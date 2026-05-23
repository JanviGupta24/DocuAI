import os
import json
import logging
import requests
import faiss
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from pypdf import PdfReader

load_dotenv()

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

# CORS
CORS(app, resources={r"/*": {"origins": os.getenv("ALLOWED_ORIGINS", "http://localhost:4000").split(",")}} )

# Configuration
ML_SERVICE_API_KEY = os.getenv("ML_SERVICE_API_KEY")
FAISS_INDEX_DIR = os.getenv("FAISS_INDEX_DIR", "./indexes")
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3")

if not os.path.exists(FAISS_INDEX_DIR):
    os.makedirs(FAISS_INDEX_DIR)

def verify_api_key():
    api_key = request.headers.get("x-api-key")
    if api_key != ML_SERVICE_API_KEY:
        return False
    return True

def get_ollama_embedding(text):
    if not text or not text.strip():
        logger.warning("Empty text provided for embedding")
        return None
    try:
        logger.info(f"Requesting embedding for text length: {len(text)}")
        response = requests.post(
            f"{OLLAMA_BASE_URL}/api/embeddings",
            json={"model": OLLAMA_MODEL, "prompt": text},
            timeout=30
        )
        if response.status_code != 200:
            logger.error(f"Ollama embedding error: {response.status_code} - {response.text}")
            return None
        return response.json()["embedding"]
    except Exception as e:
        logger.error(f"Exception during Ollama embedding: {e}")
        return None

def get_ollama_chat(prompt):
    try:
        response = requests.post(
            f"{OLLAMA_BASE_URL}/api/generate",
            json={"model": OLLAMA_MODEL, "prompt": prompt, "stream": False},
            timeout=60
        )
        response.raise_for_status()
        return response.json()["response"]
    except Exception as e:
        logger.error(f"Error calling Ollama chat: {e}")
        return "Sorry, I encountered an error communicating with the local LLM."

def chunk_text(text, chunk_size=1000, overlap=100):
    chunks = []
    text = text.strip()
    if not text: return []
    
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start += (chunk_size - overlap)
        if start >= len(text): break
    return chunks

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "model": OLLAMA_MODEL})

@app.route("/process", methods=["POST"])
def process_document():
    if not verify_api_key():
        return jsonify({"error": "Unauthorized"}), 401
    
    doc_id = request.args.get("doc_id")
    file_path = request.args.get("file_path")
    
    if not doc_id or not file_path:
        return jsonify({"error": "Missing doc_id or file_path"}), 400
    
    try:
        if not os.path.exists(file_path):
            return jsonify({"error": f"File not found: {file_path}"}), 404

        logger.info(f"Processing PDF for doc_id {doc_id}: {file_path}")
        reader = PdfReader(file_path)
        all_text = ""
        for page in reader.pages:
            text = page.extract_text()
            if text: all_text += text + "\n"
        
        if not all_text.strip():
            return jsonify({"error": "No text could be extracted from the PDF"}), 400

        chunks = chunk_text(all_text)
        logger.info(f"Generated {len(chunks)} chunks")
        
        embeddings = []
        valid_chunks = []
        for i, chunk in enumerate(chunks):
            if i % 10 == 0: logger.info(f"Embedding chunk {i}/{len(chunks)}...")
            emb = get_ollama_embedding(chunk)
            if emb:
                embeddings.append(emb)
                valid_chunks.append(chunk)
        
        if not embeddings:
            return jsonify({"error": "Failed to generate any embeddings. Check Ollama status."}), 500
            
        dimension = len(embeddings[0])
        index = faiss.IndexFlatL2(dimension)
        index.add(np.array(embeddings).astype('float32'))
        
        # Persistent storage
        doc_dir = os.path.join(FAISS_INDEX_DIR, doc_id)
        if not os.path.exists(doc_dir): os.makedirs(doc_dir)
        
        faiss.write_index(index, os.path.join(doc_dir, "index.faiss"))
        with open(os.path.join(doc_dir, "chunks.json"), 'w', encoding='utf-8') as f:
            json.dump(valid_chunks, f)
            
        return jsonify({
            "status": "ready",
            "doc_id": doc_id,
            "chunk_count": len(valid_chunks),
            "index_path": doc_dir
        })
    except Exception as e:
        logger.error(f"Error processing document {doc_id}: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route("/query", methods=["POST"])
def query_documents():
    if not verify_api_key():
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.json
    if not data: return jsonify({"error": "No data provided"}), 400
    
    doc_ids = data.get("doc_ids", [])
    query_text = data.get("query")
    
    if not doc_ids:
        return jsonify({"error": "No doc_ids provided"}), 400
    if not query_text:
        return jsonify({"error": "No query text provided"}), 400
    
    try:
        logger.info(f"Querying docs {doc_ids} with text: {query_text}")
        query_emb = get_ollama_embedding(query_text)
        if not query_emb:
            return jsonify({"error": "Failed to get query embedding from Ollama"}), 500
            
        all_relevant_chunks = []
        
        for doc_id in doc_ids:
            # New structure: indexes/{doc_id}/index.faiss
            doc_dir = os.path.join(FAISS_INDEX_DIR, doc_id)
            new_index_path = os.path.join(doc_dir, "index.faiss")
            new_chunks_path = os.path.join(doc_dir, "chunks.json")
            
            # Old structure: indexes/{doc_id}.index
            old_index_path = os.path.join(FAISS_INDEX_DIR, f"{doc_id}.index")
            old_chunks_path = os.path.join(FAISS_INDEX_DIR, f"{doc_id}.chunks.json")
            
            if os.path.exists(new_index_path) and os.path.exists(new_chunks_path):
                index = faiss.read_index(new_index_path)
                with open(new_chunks_path, 'r', encoding='utf-8') as f:
                    chunks = json.load(f)
                
                k = min(3, len(chunks))
                D, I = index.search(np.array([query_emb]).astype('float32'), k=k)
                for idx in I[0]:
                    if 0 <= idx < len(chunks):
                        all_relevant_chunks.append(chunks[idx])
            elif os.path.exists(old_index_path) and os.path.exists(old_chunks_path):
                logger.info(f"Using legacy index structure for doc_id {doc_id}")
                index = faiss.read_index(old_index_path)
                with open(old_chunks_path, 'r', encoding='utf-8') as f:
                    chunks = json.load(f)
                
                k = min(3, len(chunks))
                D, I = index.search(np.array([query_emb]).astype('float32'), k=k)
                for idx in I[0]:
                    if 0 <= idx < len(chunks):
                        all_relevant_chunks.append(chunks[idx])
            else:
                logger.warning(f"Index or chunks missing for doc_id {doc_id}")
        
        if not all_relevant_chunks:
            return jsonify({"error": "No relevant context found in the selected documents. Ensure they are indexed correctly."}), 400
            
        context = "\n\n".join(all_relevant_chunks)
        
        prompt = f"""You are a helpful document analysis assistant.
Use the following context to answer the user's question.
If you don't know the answer based on the context, say so.
Keep your answer concise and accurate.

Context:
{context}

Question: {query_text}
Answer:"""

        logger.info(f"Generating answer via Ollama...")
        answer = get_ollama_chat(prompt)
        
        citations = [{"content": chunk} for chunk in all_relevant_chunks]
            
        return jsonify({"answer": answer, "citations": citations})
        
    except Exception as e:
        logger.error(f"Error querying documents: {str(e)}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
