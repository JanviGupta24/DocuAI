# 📄 PRODUCT REQUIREMENTS DOCUMENT (PRD)
# DocuMind Pro — AI-Powered Document Intelligence Portal

> **Version:** 1.0  
> **Author:** DocuMind Pro Team  
> **Status:** Active Development  
> **Last Updated:** 2025  
> **Project Level:** Senior-level AI System ✅

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Product Vision & Goals](#3-product-vision--goals)
4. [Target Users & Personas](#4-target-users--personas)
5. [Core Features](#5-core-features)
6. [System Architecture](#6-system-architecture)
7. [Tech Stack](#7-tech-stack)
8. [Data Models](#8-data-models)
9. [API Specification](#9-api-specification)
10. [AI/ML Pipeline Specification](#10-aiml-pipeline-specification)
11. [Security Requirements](#11-security-requirements)
12. [Non-Functional Requirements](#12-non-functional-requirements)
13. [User Flows](#13-user-flows)
14. [UI/UX Requirements](#14-uiux-requirements)
15. [Testing Strategy](#15-testing-strategy)
16. [Deployment Architecture](#16-deployment-architecture)
17. [Observability & Monitoring](#17-observability--monitoring)
18. [Success Metrics](#18-success-metrics)
19. [Constraints & Risks](#19-constraints--risks)
20. [Future Enhancements](#20-future-enhancements)
21. [Glossary](#21-glossary)

---

## 1. Executive Summary

DocuMind Pro is a **production-grade, AI-powered Document Intelligence Portal** that allows users to upload large-scale document collections and interact with them through natural language. The system uses **Retrieval-Augmented Generation (RAG)**, **LangGraph agentic workflows**, **semantic search**, **citation-backed responses**, and **Redis caching** to deliver fast, accurate, and verifiable answers from any set of uploaded documents.

The platform is designed to operate in a **cloud-native, microservices environment** on AWS ECS/Fargate with full CI/CD, observability, and security hardening — making it suitable for a production portfolio project and a strong talking point in senior engineering interviews.

### One-Line Pitch
> "Upload any document collection, ask any question in plain English, and get grounded, citation-backed answers with source references — powered by RAG, LangGraph, and production-grade MLOps."

---

## 2. Problem Statement

| Pain Point | Current Reality | Impact |
|---|---|---|
| Extracting insights from large PDFs | Users manually skim 100s of pages | Hours wasted per document |
| Keyword-based search | Ctrl+F finds words, not meaning | Misses semantically relevant content |
| AI hallucinations | LLMs generate plausible but false info | Cannot be trusted without verification |
| No cross-document understanding | Each document is siloed | Cannot synthesize knowledge across sources |
| No citation trail | Responses have no source reference | Users cannot verify claims |
| Slow repeated queries | No caching — same computation every time | High latency + cost |

DocuMind Pro solves all six of these with a unified, production-ready platform.

---

## 3. Product Vision & Goals

### Vision
Enable any user — student, researcher, enterprise — to **instantly understand any document collection** through natural language, with full traceability to source material.

### Primary Goals
- Build an end-to-end RAG pipeline (upload → parse → chunk → embed → retrieve → generate)
- Deliver citation-backed, grounded responses with page-level source traceability
- Achieve < 3 second response time on cached queries, < 10 seconds on fresh queries
- Maintain > 85% answer accuracy (faithfulness to source material)
- Operate at < 2% error rate under normal load

### Secondary Goals
- Serve as a portfolio-quality project demonstrating senior AI/ML engineering skills
- Cover: Full-stack MERN, FastAPI, LangChain/LangGraph, MLOps, DevOps, AWS deployment
- Be fully explainable in a 5-minute technical interview walkthrough

---

## 4. Target Users & Personas

### Primary Users

#### Persona 1 — Student Researcher (Tushar)
- **Background:** Engineering/CS student, preparing for competitive exams
- **Use Case:** Upload research papers, textbooks, notes → ask specific questions → get summarized answers with citations
- **Pain:** Reading 50+ page papers for a single fact
- **Success:** Finds relevant answer in < 30 seconds with page reference

#### Persona 2 — Software Developer
- **Background:** Building AI-integrated applications
- **Use Case:** Upload API docs, SDK guides, RFCs → ask "how do I implement X?" → get precise code-level answers
- **Pain:** Searching across multiple documentation pages
- **Success:** Gets direct, accurate answer without reading 10 tabs

#### Persona 3 — Academic Researcher
- **Background:** PhD student or faculty member
- **Use Case:** Upload 20 papers on a topic → ask "what are the conflicting findings across these papers?" → get a comparison
- **Pain:** Synthesizing literature manually takes days
- **Success:** Gets a structured comparison with citations from all papers

### Secondary Users

#### Persona 4 — Enterprise Knowledge Manager
- **Use Case:** Upload internal SOPs, policy documents, HR manuals → employees ask questions → get self-service answers
- **Success Metric:** Reduce support tickets by 40%

#### Persona 5 — Legal/Compliance Analyst
- **Use Case:** Upload contracts, regulatory documents → ask "what are the data retention obligations in clause 7?"
- **Success Metric:** Find clause-level answers in seconds, not hours

---

## 5. Core Features

### Feature 1 — Document Ingestion Pipeline

**Description:** Users upload PDF files. The system automatically parses, chunks, embeds, and indexes them for semantic retrieval.

**Requirements:**
- Accept PDF files up to 50MB, up to 5 files per upload
- Parse text from all pages using PyMuPDF, preserving page numbers
- Chunk documents using `RecursiveCharacterTextSplitter` (chunk_size=1000, overlap=200)
- Each chunk stores metadata: `{doc_id, page_number, chunk_index, text}`
- Generate semantic embeddings using `sentence-transformers/all-MiniLM-L6-v2`
- Index embeddings in FAISS (local) or Qdrant (cloud)
- Store chunk metadata in MongoDB for citation retrieval
- Show upload status: `uploaded → processing → ready → failed`

**Acceptance Criteria:**
- A 100-page PDF is fully ingested in < 60 seconds
- Zero data loss during chunking (all text is captured)
- Each chunk can be traced back to its exact page number

---

### Feature 2 — Semantic Question Answering (RAG Pipeline)

**Description:** Users ask natural language questions. The system retrieves relevant chunks, builds a grounded context, and generates a cited answer.

**Requirements:**
- LangGraph-orchestrated pipeline: Query Rewriter → MMR Retriever → Cross-Encoder Re-ranker → Context Builder → LLM Generator → Validator
- Query rewriting: LLM rewrites vague queries before retrieval ("it" → proper noun)
- MMR retrieval: Top-5 diverse, non-redundant chunks from FAISS index
- Re-ranking: Cross-encoder scores each (query, chunk) pair, reorders by relevance
- LLM generation: GPT-4o or Ollama generates grounded answer using retrieved context
- Citation attachment: Every answer includes `{chunk_text, page_number, doc_id, confidence_score}`
- Graceful handling: "I could not find relevant information in the provided documents" when no answer exists

**Acceptance Criteria:**
- Response includes at least 1 citation for every factual claim
- Re-ranker improves retrieval quality (measured by Recall@5 > 0.7)
- Query rewriter resolves pronoun references correctly

---

### Feature 3 — Multi-Document Chat

**Description:** Users select multiple documents and ask questions that synthesize information across all of them.

**Requirements:**
- Load FAISS indexes for all selected documents
- Merge and de-duplicate retrieval results from each index
- Track which document each citation comes from
- Maintain full conversation history within a chat session
- Support follow-up questions that reference previous answers
- Display citations labeled by document name

**Acceptance Criteria:**
- Query across 3 documents returns relevant citations from all 3
- Session history is preserved across page refresh
- Follow-up "What did that paper say about X?" correctly references prior context

---

### Feature 4 — Document Comparison

**Description:** Users select 2+ documents and request a structured comparison.

**Requirements:**
- Generate structured output: `{similarities, differences, summary}`
- Highlight key differences by topic/section
- Cite source documents for every comparison point
- Support side-by-side view in UI

**Output Format:**
```json
{
  "similarities": ["Both papers agree on X", "Both use Y methodology"],
  "differences": [
    { "topic": "Conclusion", "doc1": "Claims A", "doc2": "Claims B" }
  ],
  "summary": "Paper 1 focuses on X while Paper 2 emphasizes Y...",
  "citations": [...]
}
```

---

### Feature 5 — Citation-Backed Responses

**Description:** Every AI-generated response is grounded in retrieved source material, with full traceability.

**Requirements:**
- Each citation card shows: source document name, page number, exact chunk text, confidence score (0–1)
- Confidence score derived from cross-encoder re-ranking score
- Relevant section highlighted in citation card
- Citation cards are clickable — scroll to that section in a document preview

**Acceptance Criteria:**
- Zero responses without citations when an answer is found in documents
- Citation confidence score correlates with answer quality (verified in evaluation)

---

### Feature 6 — Redis Caching (CAG — Cache-Augmented Generation)

**Description:** Cache query results, embeddings, and LLM responses to reduce latency and cost on repeated queries.

**Cache Layers:**
| Layer | Cache Key | TTL | Benefit |
|---|---|---|---|
| Final response | SHA256(query + sorted docIds) | 1 hour | Instant repeat queries |
| Embeddings | SHA256(text) | 24 hours | Skip re-embedding same text |
| Retrieved chunks | SHA256(rewritten_query + docIds) | 30 mins | Skip re-retrieval |

**Acceptance Criteria:**
- Repeat query response time < 50ms
- Cache hit rate > 60% for typical usage patterns
- Cache failure never breaks the main query flow (graceful degradation)

---

### Feature 7 — Hallucination Guardrails

**Description:** LLM-as-judge validates every generated answer before returning it to the user.

**Requirements:**
- Check: "Is every claim in the answer supported by the retrieved context?"
- LLM judge prompt: returns `VALID` or `INVALID` with reason
- On `INVALID`: LangGraph retries with original (non-rewritten) query
- On second failure: Return safe fallback message
- Track validation failures in MongoDB for monitoring

**Output Validation Rules:**
- Answer length: 20 < length < 2000 words
- Citations list: not empty when answer found
- No error strings leaked into the answer
- Answer is in the same language as the query

---

### Feature 8 — Evaluation Framework

**Description:** Quantitative scoring system for retrieval and generation quality.

**Metrics:**
| Metric | Definition | Target |
|---|---|---|
| Faithfulness | Fraction of answer sentences grounded in context | > 0.85 |
| Answer Relevance | Cosine similarity of answer embedding vs query embedding | > 0.80 |
| Recall@K | Fraction of known relevant chunks in top-K retrieved | > 0.70 at K=5 |
| Latency P95 | 95th percentile query response time | < 10 seconds |

---

### Feature 9 — Observability Dashboard

**Description:** Real-time metrics, logging, and error tracking for system health monitoring.

**Requirements:**
- Prometheus metrics exposed at `/metrics` (internal, not public)
- Grafana dashboard: query latency, cache hit rate, error rate, active sessions
- Winston structured logging (no PII, no secrets)
- Sentry error tracking with sensitive data scrubbing
- Health endpoints: `GET /health` (liveness), `GET /ready` (readiness with DB check)

---

### Feature 10 — User Authentication & Session Management

**Description:** Secure authentication with JWT, refresh token rotation, and account protection.

**Requirements:**
- Email/password registration and login
- JWT access token (15 min) in Authorization header
- Refresh token (7 days) in HttpOnly, Secure, SameSite=Strict cookie
- Refresh token rotation on every use — old token invalid after rotation
- Breach detection: token reuse triggers full session revocation
- Account lockout: 5 failed attempts → 15-minute lock
- GDPR: `GET /users/me/export` endpoint for data portability
- `DELETE /users/me` requires confirmation text (prevent accidental deletion)

---

## 6. System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER (Browser / Mobile)                       │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTPS
┌──────────────────────────────▼──────────────────────────────────┐
│               FRONTEND — Next.js + Tailwind CSS                  │
│  Upload UI │ Chat Interface │ Citation Viewer │ Dashboard        │
└──────────────────────────────┬──────────────────────────────────┘
                               │ REST API
┌──────────────────────────────▼──────────────────────────────────┐
│            API GATEWAY — Express (Node.js + TypeScript)          │
│  Auth │ Rate Limiting │ File Upload │ Route Orchestration        │
│  Zod Validation │ JWT Middleware │ Ownership Checks              │
└────────────┬────────────────────────────────┬───────────────────┘
             │ Internal API Key               │ MongoDB
┌────────────▼─────────────────┐   ┌──────────▼──────────────────┐
│  ML SERVICE — FastAPI (Python)│   │     MONGODB ATLAS            │
│  Parse │ Chunk │ Embed        │   │  Users │ Documents           │
│  Index │ Query Pipeline       │   │  ChatSessions │ EvalRuns     │
└────────────┬─────────────────┘   └─────────────────────────────┘
             │
┌────────────▼─────────────────────────────────────────────────────┐
│                  LANGGRAPH AGENTIC PIPELINE                       │
│                                                                   │
│  [Query Rewriter] → [MMR Retriever] → [Cross-Encoder Re-ranker]  │
│       → [Context Builder] → [LLM Generator] → [Validator]        │
│                                                                   │
│  Conditional: if INVALID → retry → fallback                      │
└──────┬───────────────────────────────┬───────────────────────────┘
       │                               │
┌──────▼──────────┐         ┌──────────▼──────────────┐
│  VECTOR DB       │         │     REDIS CACHE (CAG)    │
│  FAISS / Qdrant  │         │  Query │ Embed │ Response│
│  Semantic Index  │         │  TTL: 1h / 24h / 30min  │
└──────┬──────────┘         └─────────────────────────┘
       │
┌──────▼──────────────────────────────────────────────┐
│              LLM PROVIDER                             │
│  OpenAI GPT-4o (primary) │ Ollama (local fallback)   │
│  Sentence-Transformers (embeddings)                   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              OBSERVABILITY LAYER                      │
│  Prometheus + Grafana │ Winston Logs │ Sentry Errors │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              AWS DEPLOYMENT LAYER                     │
│  ECS/Fargate │ ALB │ S3 │ ElastiCache │ ECR          │
│  Route 53 │ ACM (SSL) │ WAF │ Secrets Manager        │
└─────────────────────────────────────────────────────┘
```

---

## 7. Tech Stack

### Frontend
| Technology | Purpose | Why |
|---|---|---|
| Next.js 14 (App Router) | React framework | SSR, routing, performance |
| Tailwind CSS | Styling | Rapid UI development |
| Zustand | Client state | Lightweight, no boilerplate |
| TanStack Query | Server state | Caching, retry, invalidation |
| Axios | HTTP client | Interceptors for token refresh |
| React Hook Form + Zod | Form validation | Type-safe validated forms |
| DOMPurify | XSS prevention | Sanitize user-generated HTML |
| React Dropzone | File upload UI | Drag-and-drop PDF upload |

### Backend (API Gateway)
| Technology | Purpose | Why |
|---|---|---|
| Node.js (Active LTS) | Runtime | Non-blocking I/O |
| Express | HTTP framework | Middleware ecosystem |
| TypeScript (strict) | Language | Type safety |
| Mongoose | MongoDB ODM | Schema validation + queries |
| Zod | Env + request validation | Crash-on-bad-config pattern |
| jsonwebtoken | JWT sign/verify | Access + refresh tokens |
| bcryptjs | Password hashing | Zero native dependencies |
| helmet | Security headers | CSP, XSS, clickjacking |
| cors | CORS policy | Explicit origin allowlist |
| express-rate-limit | Rate limiting | Prevent abuse |
| express-mongo-sanitize | NoSQL injection | Strip `$` and `.` from input |
| multer | File upload | Multipart form handling |
| winston | Structured logging | Production log management |
| @sentry/node | Error monitoring | Exception tracking |
| cookie-parser | Cookie parsing | HttpOnly refresh token |

### ML Service
| Technology | Purpose | Why |
|---|---|---|
| Python 3.11 | Language | AI/ML ecosystem |
| FastAPI | HTTP framework | Async, Pydantic, automatic docs |
| LangChain | RAG pipeline components | Chunkers, retrievers, chains |
| LangGraph | Agentic workflow | Stateful graph with conditionals |
| PyMuPDF (fitz) | PDF parsing | Fast, accurate text extraction |
| sentence-transformers | Embeddings | Local, free, high quality |
| FAISS | Vector index | Fast similarity search |
| cross-encoder/ms-marco | Re-ranking | Query-document relevance scoring |
| Redis (redis-py) | Caching | CAG layer |
| Pydantic | Data validation | Request/response schemas |
| Prometheus-fastapi-instrumentator | Metrics | Auto-instrument FastAPI |

### Infrastructure
| Technology | Purpose |
|---|---|
| Docker + Docker Compose | Containerization + local dev |
| AWS ECS/Fargate | Production container orchestration |
| AWS ALB | Load balancing + HTTPS termination |
| AWS S3 | PDF file storage |
| AWS ECR | Docker image registry |
| AWS ElastiCache | Managed Redis |
| AWS Secrets Manager | Secret storage (never in env vars) |
| MongoDB Atlas | Managed MongoDB |
| GitHub Actions | CI/CD pipeline |
| Prometheus + Grafana | Metrics + dashboards |

---

## 8. Data Models

### User Model
```
User {
  _id:               ObjectId
  email:             String (unique, lowercase, indexed)
  passwordHash:      String (bcrypt, cost 12)
  name:              String
  role:              Enum ["user", "admin"]
  refreshTokenHash:  String (bcrypt hash of refresh token)
  loginAttempts:     Number (default: 0)
  lockUntil:         Date (TTL-indexed)
  isDeleted:         Boolean (default: false)
  deletedAt:         Date
  createdAt:         Date
  updatedAt:         Date
}
```

### Document Model
```
Document {
  _id:              ObjectId
  userId:           ObjectId → User (indexed)
  filename:         String (sanitized, no original filename)
  originalName:     String (display only)
  s3Key:            String (AWS S3 object key)
  mimeType:         String (must be "application/pdf")
  fileSize:         Number (bytes)
  status:           Enum ["uploaded", "processing", "ready", "failed"]
  chunkCount:       Number
  faissIndexPath:   String (path to saved FAISS index file)
  isDeleted:        Boolean
  deletedAt:        Date
  createdAt:        Date
  updatedAt:        Date
}
```

### Chunk Model (MongoDB — for citation retrieval)
```
Chunk {
  _id:        ObjectId
  docId:      ObjectId → Document (indexed)
  userId:     ObjectId → User (indexed)
  pageNumber: Number
  chunkIndex: Number
  text:       String
  createdAt:  Date
}
```

### ChatSession Model
```
ChatSession {
  _id:        ObjectId
  userId:     ObjectId → User (indexed)
  docIds:     [ObjectId] → [Document]
  title:      String (auto-generated from first query)
  messages: [
    {
      role:      Enum ["user", "assistant"]
      content:   String
      citations: [
        {
          chunkId:    ObjectId
          docId:      ObjectId
          docName:    String
          pageNumber: Number
          chunkText:  String
          confidence: Number (0-1)
        }
      ]
      timestamp:  Date
    }
  ]
  isDeleted:  Boolean
  createdAt:  Date
  updatedAt:  Date
}
```

### EvaluationRun Model
```
EvaluationRun {
  _id:         ObjectId
  runId:       String (UUID)
  timestamp:   Date
  metrics: {
    faithfulness:     Number (0-1)
    answerRelevance:  Number (0-1)
    recallAtK:        Number (0-1)
    avgLatencyMs:     Number
    cacheHitRate:     Number (0-1)
  }
  sampleCount:  Number
  createdAt:    Date
}
```

---

## 9. API Specification

### Authentication Routes

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | No | Register new user |
| POST | `/api/v1/auth/login` | No | Login, returns access token + sets cookie |
| POST | `/api/v1/auth/refresh` | Cookie | Rotate refresh token, return new access token |
| POST | `/api/v1/auth/logout` | JWT | Revoke refresh token, clear cookie |
| GET | `/api/v1/users/me` | JWT | Get current user profile |
| GET | `/api/v1/users/me/export` | JWT | Export all user data (GDPR) |
| DELETE | `/api/v1/users/me` | JWT | Soft delete account (requires confirmation text) |

### Document Routes

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/documents/upload` | JWT | Upload 1-5 PDFs, trigger ingestion |
| GET | `/api/v1/documents` | JWT | List user's documents (paginated) |
| GET | `/api/v1/documents/:id` | JWT | Get document details + status |
| DELETE | `/api/v1/documents/:id` | JWT | Soft delete document |

### Chat Routes

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/chat` | JWT | Send query, get cited answer |
| GET | `/api/v1/chat` | JWT | List user's chat sessions |
| GET | `/api/v1/chat/:sessionId` | JWT | Get full session with messages |
| DELETE | `/api/v1/chat/:sessionId` | JWT | Delete chat session |

### Comparison Routes

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/compare` | JWT | Compare 2+ documents |

### Utility Routes

| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/health` | No | Liveness check |
| GET | `/ready` | No | Readiness check (DB connected) |
| POST | `/api/v1/evaluate` | Admin | Run evaluation batch |

### Standard Response Shapes

**Success:**
```json
{ "success": true, "data": { ... } }
```

**Paginated Success:**
```json
{
  "success": true,
  "data": [...],
  "pagination": { "total": 100, "page": 1, "limit": 20, "totalPages": 5 }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human readable message",
    "fields": { "email": ["Invalid email address"] }
  }
}
```

### Error Code Reference

| HTTP | Code | When |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Zod validation failed |
| 400 | `INVALID_FILE_TYPE` | Non-PDF uploaded |
| 400 | `FILE_TOO_LARGE` | File > 50MB |
| 401 | `UNAUTHORIZED` | No token |
| 401 | `TOKEN_EXPIRED` | Access token expired |
| 401 | `TOKEN_INVALID` | Token tampered |
| 401 | `REFRESH_TOKEN_INVALID` | Refresh token invalid or reused |
| 403 | `FORBIDDEN` | Wrong role |
| 403 | `ACCOUNT_LOCKED` | Too many failed logins |
| 404 | `NOT_FOUND` | Resource not found or wrong user |
| 409 | `CONFLICT` | Duplicate resource |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Unhandled server error |
| 503 | `ML_SERVICE_UNAVAILABLE` | FastAPI service down |

---

## 10. AI/ML Pipeline Specification

### LangGraph State Definition

```python
AgentState {
  original_query:   str        # Raw user query
  rewritten_query:  str        # LLM-rewritten query
  doc_ids:          list[str]  # Selected document IDs
  session_id:       str        # Chat session ID
  retrieved_chunks: list[dict] # MMR retrieval results
  reranked_chunks:  list[dict] # Cross-encoder ranked results
  context:          str        # Formatted context for LLM
  answer:           str        # Generated answer
  citations:        list[dict] # Source references
  is_valid:         bool       # Validator result
  retry_count:      int        # Number of retries (max: 1)
  error:            str        # Error message if any
}
```

### Node Specifications

**Node 1 — Query Rewriter**
- Input: `original_query`
- Process: LLM call with prompt to resolve pronouns, add specificity, preserve intent
- Output: `rewritten_query`
- Fallback: If LLM fails, `rewritten_query = original_query`

**Node 2 — MMR Retriever**
- Input: `rewritten_query`, `doc_ids`
- Process: Embed query → search all selected FAISS indexes → MMR selection (top 20 → diverse top 5)
- Output: `retrieved_chunks` with `{text, page, doc_id, similarity_score}`
- Config: `lambda_mult=0.7` (balance relevance vs diversity)

**Node 3 — Cross-Encoder Re-ranker**
- Input: `rewritten_query`, `retrieved_chunks`
- Model: `cross-encoder/ms-marco-MiniLM-L-6-v2`
- Process: Score each (query, chunk) pair → sort descending → return top 3
- Output: `reranked_chunks` with `confidence` scores

**Node 4 — Context Builder**
- Input: `reranked_chunks`
- Process: Format chunks into LLM-ready context string with document/page labels
- Output: `context` (formatted string)

**Node 5 — LLM Generator**
- Input: `rewritten_query`, `context`
- Model: GPT-4o (primary), Ollama Llama 3 (fallback)
- System prompt: Instructs LLM to answer ONLY from provided context, cite sources
- Output: `answer` (string), `citations` (list)

**Node 6 — Validator**
- Input: `answer`, `reranked_chunks`
- Process: LLM judge prompt → "Is every claim in the answer grounded in context?"
- Output: `is_valid` (bool)
- On INVALID + `retry_count < 1`: → route back to Retriever with original query
- On INVALID + `retry_count >= 1`: → return safe fallback message

### Graph Edges

```
Entry → Query Rewriter
Query Rewriter → MMR Retriever
MMR Retriever → Re-ranker
Re-ranker → Context Builder
Context Builder → LLM Generator
LLM Generator → Validator
Validator → END (if is_valid = True)
Validator → MMR Retriever (if is_valid = False, retry_count < 1)
Validator → Safe Fallback (if is_valid = False, retry_count >= 1)
```

### Embedding Model
- Model: `sentence-transformers/all-MiniLM-L6-v2`
- Dimensions: 384
- Run locally on ML service (no API cost for embeddings)
- Batch size: 64 chunks per embedding call

### Chunking Strategy
- Splitter: `RecursiveCharacterTextSplitter`
- `chunk_size`: 1000 characters
- `chunk_overlap`: 200 characters
- Separators (in order): `["\n\n", "\n", " ", ""]`
- Metadata per chunk: `{doc_id, page_number, chunk_index, source_filename}`

---

## 11. Security Requirements

### Authentication Security
- JWT access token: 15 minutes, signed with 64-char random secret
- Refresh token: 7 days, stored as bcrypt hash (cost 10) in MongoDB
- Refresh token rotation: new token issued on every refresh call
- Breach detection: token reuse → immediately revoke all sessions for that user
- Account lockout: 5 failed login attempts → 15-minute lock (TTL-indexed)
- Generic error messages: never confirm whether an email is registered

### Transport & Headers
- HTTPS enforced in production (HTTP → HTTPS redirect via ALB)
- `helmet()` for all security headers (CSP, HSTS, X-Frame-Options, etc.)
- CORS: explicit origin allowlist from environment variable, never `*` with credentials
- Cookie: `HttpOnly; Secure; SameSite=Strict; Path=/api/v1/auth/refresh` (scoped)

### Input Validation
- Zod validation on every route that accepts body/query/params
- `express-mongo-sanitize()` strips `$` and `.` from all request inputs (NoSQL injection)
- `express.json({ limit: '10kb' })` prevents payload bomb attacks
- File uploads: MIME type validation + file size limit on both client and server
- Path traversal prevention in ML service file access

### Authorization
- `assertOwnership()` used in every controller accessing a resource by ID
- Always returns 404 (not 403) when resource belongs to different user — never confirm existence
- All MongoDB queries filter by `userId`

### Secrets Management
- All secrets in AWS Secrets Manager (production) or `.env` (local only)
- `.env` files never committed (enforced by `.gitignore` + `gitleaks` in CI)
- Sensitive stored data (any third-party tokens) encrypted with AES-256-GCM before DB storage
- Never log: passwords, access tokens, refresh tokens, API keys, or raw PII

### Rate Limiting
| Route | Limit |
|---|---|
| `/api/v1/auth/*` | 10 req/min (failed only) |
| `/api/v1/documents/upload` | 5 req/min |
| `/api/v1/chat` | 20 req/min (per user) |
| All `/api/*` | 100 req/min (global) |

### Infrastructure Security
- Docker containers: run as non-root user
- S3: block all public access, SSE-S3 encryption, access logging
- MongoDB Atlas: IP allowlist = only ECS subnet IPs
- Redis: VPC-only access, AUTH token enabled
- WAF: enabled on ALB

---

## 12. Non-Functional Requirements

| Requirement | Target |
|---|---|
| **Availability** | 99.5% uptime (3.6 hours downtime/month max) |
| **Response Latency (cached)** | < 50ms (P95) |
| **Response Latency (fresh query)** | < 10 seconds (P95) |
| **Ingestion Speed** | 100-page PDF ingested in < 60 seconds |
| **Throughput** | 50 concurrent users without degradation |
| **Error Rate** | < 2% of all requests |
| **Cache Hit Rate** | > 60% for typical usage patterns |
| **Answer Faithfulness** | > 85% |
| **Scalability** | ECS auto-scaling based on CPU/memory |
| **Data Retention** | User data deleted within 30 days of account deletion |
| **Audit Logging** | All authentication events logged |

---

## 13. User Flows

### Flow 1 — New User Registration & First Query

```
1. User visits app → clicks "Sign Up"
2. Enters name, email, password
3. POST /api/v1/auth/register → 201 Created
4. Auto-login: POST /api/v1/auth/login
5. Receives accessToken (stored in memory), refreshToken (HttpOnly cookie)
6. Redirected to /dashboard
7. Clicks "Upload Document"
8. Drags PDF onto dropzone → client validates (PDF? < 50MB?)
9. POST /api/v1/documents/upload
10. Backend saves file, triggers ML ingestion via internal API
11. ML service: parse → chunk → embed → index → update status to "ready"
12. Frontend polls document status → shows "Ready" badge
13. User clicks "Start Chat" → selects document(s)
14. Types question in chat box
15. POST /api/v1/chat with {query, docIds, sessionId}
16. Backend forwards to ML service
17. LangGraph pipeline runs (rewrite → retrieve → rerank → generate → validate)
18. Response returned with answer + citations
19. User sees answer with clickable citation cards showing page numbers
```

### Flow 2 — Returning User (Session Restore)

```
1. User opens browser tab
2. AuthProvider useEffect: POST /api/v1/auth/refresh (sends HttpOnly cookie)
3. If valid: receives new accessToken → GET /users/me → user logged in
4. If expired: redirected to /login silently
5. User picks up where they left off
```

### Flow 3 — Token Expiry During Active Session

```
1. User making API requests normally
2. Access token expires (after 15 min)
3. Next API call returns 401 TOKEN_EXPIRED
4. Axios interceptor catches 401
5. Single-flight refresh: POST /auth/refresh (max 1 simultaneous call)
6. New accessToken received, stored in memory
7. Original request retried with new token
8. User sees no interruption
```

### Flow 4 — Document Comparison

```
1. User selects 2+ documents in the sidebar
2. Clicks "Compare Documents"
3. POST /api/v1/compare with {docIds}
4. ML service retrieves representative chunks from each document
5. LLM generates structured comparison
6. UI shows similarities, differences, summary in comparison cards
7. Each point has citation cards showing which document it came from
```

---

## 14. UI/UX Requirements

### Pages

| Page | Route | Description |
|---|---|---|
| Landing | `/` | Product overview, features, sign up CTA |
| Auth | `/login`, `/register` | Email/password forms |
| Dashboard | `/dashboard` | Upload history, session list, usage stats |
| Upload | `/upload` | Drag-and-drop PDF uploader, progress bar |
| Chat | `/chat/:sessionId` | Chat interface with document selector sidebar |
| Compare | `/compare` | Document comparison view |
| Settings | `/settings` | Profile, session management, data export |

### Key UI Components

**FileUploader**
- Drag-and-drop zone with visual feedback
- Shows file name, size, type validation feedback before upload
- Progress bar during upload + processing
- Status badges: Uploaded → Processing → Ready → Failed

**ChatWindow**
- Message list (user + assistant bubbles)
- Typing indicator during query processing
- Graceful error state with retry button
- Auto-scroll to latest message

**CitationCard**
- Source document name + page number
- Confidence score bar (visual)
- Expandable chunk text preview
- Subtle highlight of the relevant sentence

**DocumentSidebar**
- Checkbox multi-select for documents to include in context
- Filter by status (Ready only)
- Document name + page count + upload date

### UX Principles
- Never show raw error objects to users — always human-readable messages
- Loading state for every async operation
- Empty states with clear action prompts (e.g., "No documents yet — Upload your first PDF")
- Mobile responsive down to 375px viewport width

---

## 15. Testing Strategy

### Unit Tests (pytest for ML, jest for backend)

**ML Service:**
- `test_parser.py`: Parse a known 5-page PDF → verify 5 pages, correct text on page 1
- `test_chunker.py`: Chunk 10,000-char text → verify no chunk > 1000 chars, overlap = 200
- `test_embedder.py`: Embed 3 chunks → verify output shape [3, 384]
- `test_retriever.py`: Given known embeddings → verify top-K cosine similarity correct
- `test_reranker.py`: Given query + 5 chunks → verify highest-scoring chunk ranked #1
- `test_cache.py`: Set cache → get cache → verify identical response
- `test_validator.py`: Grounded answer → VALID; hallucinated claim → INVALID

**Backend:**
- `auth.service.test.ts`: Register/login/refresh/logout with all edge cases
- `ownershipCheck.test.ts`: Assert 404 returned when userId doesn't match
- `validation.test.ts`: Zod schemas reject invalid input correctly

### Integration Tests

- Full ingest pipeline: upload PDF → verify chunks in MongoDB + FAISS index on disk
- Full query pipeline: query → response has answer + citations (no mocks)
- Multi-doc query: query across 2 docs → citations from both
- Auth flow: register → login → access protected route → refresh → logout → 401

### End-to-End Tests (Playwright)

- `upload-and-query.spec.ts`: Register → upload PDF → ask question → see cited answer
- `multi-doc.spec.ts`: Upload 2 PDFs → select both → ask cross-document question → citations from both
- `session-restore.spec.ts`: Login → hard refresh → session restored without re-login
- `comparison.spec.ts`: Select 2 docs → compare → structured output shown

### Performance Tests

- Simulate 50 concurrent queries → verify P95 latency < 10 seconds
- Upload 10 PDFs simultaneously → verify all ingested within 2 minutes
- Cache hit test: fire same query 10 times → verify 9 responses < 100ms

---

## 16. Deployment Architecture

### AWS Services

```
Internet
   ↓
Route 53 (DNS)
   ↓
ACM (SSL Certificate)
   ↓
ALB (Application Load Balancer)
  ├─ /          → ECS Frontend Service (Next.js)
  ├─ /api/*     → ECS Backend Service (Express)
  └─ /ml/*      → ECS ML Service (FastAPI) [internal only]
        ↓
ECS/Fargate Cluster
  ├─ Frontend Task (Next.js)
  ├─ Backend Task (Express)
  └─ ML Service Task (FastAPI)
        ↓
  MongoDB Atlas (managed)
  ElastiCache Redis (managed)
  S3 Bucket (PDFs)
  ECR (Docker images)
  Secrets Manager (all secrets)
```

### Container Configuration

| Service | CPU | Memory | Min Tasks | Max Tasks |
|---|---|---|---|---|
| Frontend | 0.25 vCPU | 512 MB | 1 | 3 |
| Backend | 0.5 vCPU | 1 GB | 1 | 5 |
| ML Service | 1 vCPU | 2 GB | 1 | 3 |

### CI/CD Pipeline (GitHub Actions)

```
Trigger: Push to main / PR

Step 1: secret-scanning (gitleaks)
Step 2: npm audit --audit-level=high (backend + frontend)
Step 3: tsc --noEmit (backend + frontend)
Step 4: pytest (ml-service)
Step 5: jest (backend)
Step 6: playwright (e2e)
Step 7: docker build + push to ECR
Step 8: aws ecs update-service (rolling deploy, green pipeline only)
```

---

## 17. Observability & Monitoring

### Prometheus Metrics (no PII in labels)

| Metric | Type | Labels | Description |
|---|---|---|---|
| `documind_query_seconds` | Histogram | `status` (success/error) | End-to-end query latency |
| `documind_cache_hits_total` | Counter | — | Redis cache hits |
| `documind_cache_misses_total` | Counter | — | Redis cache misses |
| `documind_ingestion_errors_total` | Counter | — | Document ingestion failures |
| `documind_active_sessions` | Gauge | — | Active chat sessions |
| `documind_validation_failures_total` | Counter | — | LLM validator rejections |

### Grafana Dashboard Panels
- Query latency histogram (P50, P95, P99)
- Cache hit rate over time
- Error rate over time
- Active sessions gauge
- Document ingestion queue depth
- LLM API cost estimate (tokens used × price)

### Alerts
- P95 query latency > 15 seconds → PagerDuty/Slack alert
- Error rate > 5% for 5 minutes → Critical alert
- MongoDB connection failure → Critical alert
- Redis connection failure → Warning alert (degraded mode)

### Log Levels
| Level | When to use |
|---|---|
| ERROR | Unhandled exceptions, service failures |
| WARN | Validation failures, cache misses, retry events |
| INFO | Request lifecycle, document ingestion events |
| DEBUG | Detailed pipeline steps (development only) |

**Never log:** email addresses, passwords, tokens, API keys, chunk content, user query text (privacy)

---

## 18. Success Metrics

### Technical KPIs

| Metric | Target | Measurement Method |
|---|---|---|
| Response time (P95, cached) | < 50ms | Prometheus histogram |
| Response time (P95, fresh) | < 10 seconds | Prometheus histogram |
| Answer faithfulness | > 85% | Evaluation framework |
| Answer relevance | > 80% | Evaluation framework |
| Retrieval Recall@5 | > 0.70 | Evaluation framework |
| Cache hit rate | > 60% | Redis hit/miss counters |
| System uptime | > 99.5% | ALB health checks |
| Error rate | < 2% | Sentry + Prometheus |

### Business KPIs (after launch)

| Metric | Target |
|---|---|
| Documents processed per day | > 100 |
| Average session length | > 5 queries |
| User retention (7-day) | > 40% |
| Hallucination complaints | < 1% of sessions |

---

## 19. Constraints & Risks

### Technical Constraints
- OpenAI API cost: GPT-4o is expensive at scale → mitigate with Redis caching + Ollama fallback
- FAISS in-memory limitation: large document collections may exceed memory → migrate to Qdrant for scale
- Cold start latency: sentence-transformer model loads on first request → pre-warm containers
- PyMuPDF: scanned PDFs (image-only) return empty text → add OCR fallback (Tesseract) in Phase 2

### Security Risks
| Risk | Mitigation |
|---|---|
| Prompt injection via uploaded PDF | Validate/sanitize extracted text; sandbox LLM calls |
| Data leakage across users | All queries filter by userId; assertOwnership() everywhere |
| FAISS index poisoning | Index stored per user, never shared |
| LLM hallucination | Validator node + faithfulness check before response |

### Operational Risks
| Risk | Mitigation |
|---|---|
| OpenAI API outage | Ollama local fallback; graceful error message |
| Redis unavailable | Cache errors never break query flow (try/catch wrapping) |
| MongoDB slow queries | Compound indexes on (userId, isDeleted), (docId) |
| Large PDF processing timeout | Background job queue; async status polling |

---

## 20. Future Enhancements

| Priority | Feature | Description |
|---|---|---|
| High | OCR support | Process scanned/image PDFs using Tesseract |
| High | Qdrant migration | Replace FAISS with Qdrant for cloud-native vector storage |
| Medium | Multi-language | Support Hindi, Spanish, French queries and documents |
| Medium | Role-based access | Admin → Manager → Viewer roles with granular permissions |
| Medium | Real-time collaboration | Multiple users in same chat session (Socket.io rooms) |
| Medium | Knowledge graph | Extract entity relationships from documents into a graph |
| Low | Plugin ecosystem | Integrate with Notion, Google Drive, Confluence |
| Low | Voice input | Speech-to-text query input |
| Low | Document annotations | Highlight + annotate sections in PDF viewer |

---

## 21. Glossary

| Term | Definition |
|---|---|
| **RAG** | Retrieval-Augmented Generation — augmenting LLM responses with retrieved external documents |
| **LangGraph** | A library for building stateful, multi-node AI agent workflows as directed graphs |
| **MMR** | Max Marginal Relevance — retrieval strategy balancing relevance AND diversity |
| **Cross-Encoder** | A re-ranking model that scores (query, document) pairs jointly for relevance |
| **CAG** | Cache-Augmented Generation — using Redis to cache LLM responses for repeated queries |
| **FAISS** | Facebook AI Similarity Search — fast vector index for nearest neighbor retrieval |
| **Embedding** | Dense numerical vector representation of text, capturing semantic meaning |
| **Hallucination** | When an LLM generates factually incorrect content not supported by source material |
| **Faithfulness** | Metric measuring whether LLM answer claims are grounded in retrieved context |
| **IDOR** | Insecure Direct Object Reference — accessing another user's resource via their ID |
| **JWT** | JSON Web Token — compact, signed token for stateless authentication |
| **HttpOnly Cookie** | Browser cookie inaccessible to JavaScript — protects refresh tokens from XSS |
| **Soft Delete** | Marking records as deleted (isDeleted=true) without removing from database |
| **Single-Flight** | Pattern ensuring only one in-flight refresh request runs at a time |
| **TTL Index** | MongoDB index that automatically deletes documents after a set time |
| **ECS/Fargate** | AWS managed container orchestration with no EC2 server management |

---

*DocuMind Pro PRD v1.0 — This document is the single source of truth for product requirements.*
