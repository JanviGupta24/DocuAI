<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/Flask-3-000000?style=for-the-badge&logo=flask" alt="Flask" />
  <img src="https://img.shields.io/badge/MongoDB-9-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Ollama-LLM-blue?style=for-the-badge" alt="Ollama" />
  <img src="https://img.shields.io/badge/FAISS-Vector_DB-orange?style=for-the-badge" alt="FAISS" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
</p>

# 🧠 DocuMind AI

> **Privacy-first, fully local AI-powered document intelligence platform.**
> Upload PDFs, build vector embeddings, and chat with your documents — all running 100% on your own hardware. No cloud. No tracking. Complete data sovereignty.

---

## 🎯 What is DocuMind AI?

DocuMind AI is a full-stack **Retrieval-Augmented Generation (RAG)** application that enables users to upload PDF documents, automatically index them into a vector database, and have intelligent, context-aware conversations with their content using a locally running LLM.

Unlike cloud-based solutions (ChatGPT, Claude, etc.), DocuMind runs **entirely offline** — your documents never leave your machine.

### Key Differentiators

| Feature | DocuMind AI | Cloud Alternatives |
|---|---|---|
| **Data Privacy** | ✅ 100% local, zero cloud uploads | ❌ Data sent to third-party servers |
| **LLM Inference** | ✅ Local via Ollama (Llama 3, Mistral, etc.) | ❌ API-dependent, rate-limited |
| **Vector Search** | ✅ FAISS — blazing-fast similarity search | ⚠️ Cloud-hosted vector DBs |
| **Cost** | ✅ Free after setup | ❌ Per-token API pricing |
| **Offline Mode** | ✅ Full functionality without internet | ❌ Requires constant connectivity |

---

## 🏗️ Architecture

DocuMind AI follows a **microservices architecture** with three independently deployable services:

```
┌─────────────────────────────────────────────────────────────────┐
│                        DocuMind AI                              │
│                                                                 │
│  ┌───────────────┐   ┌───────────────┐   ┌──────────────────┐  │
│  │   Frontend     │   │   Backend     │   │   ML Service      │  │
│  │   Next.js 16   │──▶│   Express 5   │──▶│   Flask + FAISS   │  │
│  │   Port: 3000   │   │   Port: 4000  │   │   Port: 8000      │  │
│  └───────────────┘   └───────┬───────┘   └────────┬─────────┘  │
│                              │                     │            │
│                        ┌─────▼─────┐         ┌─────▼─────┐     │
│                        │  MongoDB  │         │   Ollama   │     │
│                        │  :27017   │         │   :11434   │     │
│                        └───────────┘         └───────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow — RAG Pipeline

```
User uploads PDF
       │
       ▼
┌──────────────────┐
│ Backend receives  │ ──▶ Stores metadata in MongoDB
│ file via Multer   │ ──▶ Saves file to disk
└────────┬─────────┘
         │
         ▼  (async HTTP call)
┌──────────────────┐
│  ML Service       │
│  1. Extract text   │ ──▶ PyPDF
│  2. Chunk text     │ ──▶ 1000-char sliding window (100 overlap)
│  3. Embed chunks   │ ──▶ Ollama embeddings API
│  4. Build index    │ ──▶ FAISS IndexFlatL2
│  5. Persist to disk│ ──▶ indexes/{doc_id}/
└──────────────────┘

User asks a question
       │
       ▼
┌──────────────────┐
│ Backend routes    │ ──▶ Chat service
│ query to ML svc   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  ML Service       │
│  1. Embed query    │ ──▶ Ollama
│  2. FAISS search   │ ──▶ Top-3 nearest chunks
│  3. Build prompt   │ ──▶ Context + Question → LLM
│  4. Generate answer│ ──▶ Ollama /api/generate
└──────────────────┘
         │
         ▼
   Answer + Citations returned to user
```

---

## ✨ Features

### 📄 Document Management
- **PDF Upload & Processing** — Drag-and-drop PDF upload with automatic text extraction
- **Background Indexing** — Documents are chunked and vectorized asynchronously
- **Status Tracking** — Real-time document status (`uploaded` → `processing` → `ready` → `failed`)
- **Search & Filter** — Client-side search across uploaded documents
- **Soft Delete** — Documents are soft-deleted with timestamp for audit trail

### 💬 AI Chat Interface
- **Multi-Document Chat** — Query across multiple documents in a single conversation
- **Citation Tracking** — Every AI response includes source citations from the original documents
- **Session Persistence** — Chat history stored in MongoDB with full message threading
- **Context-Aware Responses** — RAG pipeline ensures answers are grounded in your actual documents

### 🔐 Authentication & Security
- **JWT Authentication** — Access + Refresh token pair with automatic rotation
- **Brute-Force Protection** — Account lockout after 5 failed attempts (15-minute cooldown)
- **Refresh Token Rotation** — Detect and revoke reused tokens (replay attack prevention)
- **Bcrypt Password Hashing** — 12 salt rounds for password storage
- **Helmet.js** — Security headers (CSP, HSTS, X-Frame-Options, etc.)
- **MongoDB Sanitization** — NoSQL injection prevention via `express-mongo-sanitize`
- **Rate Limiting** — 100 requests/minute per IP on API routes
- **Zod Validation** — Runtime schema validation for all environment variables and request payloads
- **Sensitive Field Stripping** — `passwordHash`, `refreshTokenHash`, `loginAttempts` never returned to client

### 🎨 Frontend
- **Modern Dark UI** — Premium glassmorphism design with gradient accents
- **Framer Motion Animations** — Smooth page transitions, scroll animations, and micro-interactions
- **Responsive Design** — Mobile-first layout with Tailwind CSS v4
- **Interactive Landing Page** — 10+ animated sections (Hero, Features, How It Works, AI Capabilities, FAQ, etc.)
- **Cursor Glow Effect** — Subtle radial gradient following mouse movement
- **Scroll Progress Bar** — Animated progress indicator at top of page

### 🤖 ML / AI Pipeline
- **Local LLM Inference** — Powered by Ollama (Llama 3, Mistral, Phi, etc.)
- **FAISS Vector Store** — Facebook AI Similarity Search for sub-millisecond nearest-neighbor lookup
- **Sliding Window Chunking** — 1000-character chunks with 100-character overlap for context continuity
- **API Key Authentication** — Internal service-to-service auth for ML endpoints

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router, SSR/SSG |
| **React 19** | UI library |
| **TypeScript 6** | Type-safe development |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Animations and transitions |
| **Zustand** | Lightweight state management |
| **React Hook Form + Zod** | Form handling with schema validation |
| **Axios** | HTTP client |
| **Lucide React** | Icon library |

### Backend
| Technology | Purpose |
|---|---|
| **Express 5** | HTTP framework |
| **TypeScript 6** | Type-safe server code |
| **Mongoose 9** | MongoDB ODM |
| **JWT (jsonwebtoken)** | Token-based authentication |
| **Bcrypt.js** | Password hashing |
| **Multer** | File upload handling |
| **Winston** | Structured logging |
| **Helmet** | Security headers |
| **Zod** | Runtime validation |
| **Morgan** | HTTP request logging |

### ML Service
| Technology | Purpose |
|---|---|
| **Flask 3** | Lightweight Python web framework |
| **FAISS (faiss-cpu)** | Vector similarity search |
| **Ollama** | Local LLM inference engine |
| **PyPDF** | PDF text extraction |
| **NumPy** | Numerical operations for embeddings |

### Infrastructure
| Technology | Purpose |
|---|---|
| **MongoDB** | Primary database |
| **Redis** | Caching & session store (planned) |
| **Docker** | Containerization (scaffolded) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 22.x
- **Python** ≥ 3.12
- **MongoDB** ≥ 7.x (running locally or via Atlas)
- **Ollama** — [Install Ollama](https://ollama.ai/download)
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/DocuMind-AI.git
cd DocuMind-AI
```

### 2. Install Ollama & Pull a Model

```bash
# Install Ollama (visit https://ollama.ai for your OS)
# Then pull the default model:
ollama pull llama3
```

### 3. Set Up the Backend

```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env and set your MongoDB URI, JWT secrets, etc.
```

<details>
<summary>📋 Backend Environment Variables</summary>

```env
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://localhost:27017/documind_dev
JWT_ACCESS_SECRET=<generate-64-char-hex>
JWT_REFRESH_SECRET=<generate-64-char-hex>
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
CORS_ORIGINS=http://localhost:3000
ENCRYPTION_KEY=<generate-64-char-hex>
ML_SERVICE_URL=http://localhost:8000
ML_SERVICE_API_KEY=<random-32-char-string>
REDIS_URL=redis://localhost:6379
```

Generate secrets with:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

</details>

### 4. Set Up the Frontend

```bash
cd ../frontend
npm install

# Create environment file
cp .env.example .env
```

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

### 5. Set Up the ML Service

```bash
cd ../ml-service
pip install flask flask-cors python-dotenv pypdf faiss-cpu numpy requests

# Create environment file
cp .env.example .env
```

```env
ML_SERVICE_API_KEY=<same-key-as-backend>
FAISS_INDEX_DIR=./indexes
ALLOWED_ORIGINS=http://localhost:4000
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3:latest
```

### 6. Start All Services

Open three terminal windows:

```bash
# Terminal 1 — Backend
cd backend
npm run dev
# ✅ Server listening on port 4000

# Terminal 2 — Frontend
cd frontend
npm run dev
# ✅ Ready on http://localhost:3000

# Terminal 3 — ML Service
cd ml-service
python main.py
# ✅ Running on http://localhost:8000
```

### 7. Open the App

Navigate to **http://localhost:3000** and you're ready to go! 🎉

---

## 📁 Project Structure

```
DocuMind-AI/
├── frontend/                    # Next.js 16 + React 19
│   ├── src/
│   │   ├── app/                 # App Router pages
│   │   │   ├── page.tsx         # Landing page (10+ animated sections)
│   │   │   ├── login/           # Login page
│   │   │   ├── register/        # Registration page
│   │   │   ├── dashboard/       # Document management dashboard
│   │   │   │   ├── documents/   # Document listing
│   │   │   │   ├── chats/       # Chat sessions
│   │   │   │   ├── explore/     # Explore section
│   │   │   │   ├── logs/        # Audit logs
│   │   │   │   └── settings/    # User settings
│   │   │   └── chat/[sessionId] # Dynamic chat interface
│   │   ├── components/
│   │   │   ├── landing/         # 10 landing page section components
│   │   │   ├── ui/              # Reusable UI primitives
│   │   │   ├── Navbar.tsx       # App navigation bar
│   │   │   └── Sidebar.tsx      # Dashboard sidebar
│   │   └── lib/
│   │       ├── api/             # Axios client configuration
│   │       └── auth/            # Authentication utilities
│   └── tailwind.config.ts
│
├── backend/                     # Express 5 + TypeScript
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.ts            # MongoDB connection
│   │   │   └── env.ts           # Zod-validated environment config
│   │   ├── middleware/
│   │   │   ├── requireAuth.ts   # JWT authentication guard
│   │   │   ├── errorHandler.ts  # Central error handler
│   │   │   ├── upload.middleware.ts  # Multer file upload config
│   │   │   └── validate.ts      # Request validation middleware
│   │   ├── modules/
│   │   │   ├── auth/            # Authentication (register, login, refresh, logout)
│   │   │   ├── users/           # User profile management
│   │   │   ├── documents/       # Document CRUD + ML processing trigger
│   │   │   ├── chat/            # Chat sessions + RAG query orchestration
│   │   │   └── compare/         # Document comparison (planned)
│   │   ├── services/
│   │   │   └── mlService.ts     # ML service HTTP client
│   │   ├── utils/
│   │   │   ├── jwt.ts           # JWT sign/verify helpers
│   │   │   ├── logger.ts        # Winston logger
│   │   │   ├── encryption.ts    # Data encryption utilities
│   │   │   ├── response.ts      # Standardized API responses
│   │   │   └── ownershipCheck.ts # Resource ownership validation
│   │   ├── app.ts               # Express app setup (security, CORS, rate limiting)
│   │   └── server.ts            # Server bootstrap
│   └── package.json
│
├── ml-service/                  # Flask + Python
│   ├── main.py                  # RAG pipeline (process, query, health)
│   ├── indexes/                 # FAISS index storage (per-document)
│   └── requirements.txt
│
├── docs/
│   ├── DOCUMIND_PRD.md          # Product Requirements Document
│   └── DOCUMIND_BUILD_PLAN.md   # Technical Build Plan
│
├── docker/                      # Docker configuration (scaffolded)
├── infra/                       # Infrastructure as Code (scaffolded)
├── .github/workflows/           # CI/CD pipelines (scaffolded)
└── .gitignore
```

---

## 🔌 API Reference

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/auth/register` | Create a new account |
| `POST` | `/api/v1/auth/login` | Login & receive tokens |
| `POST` | `/api/v1/auth/refresh` | Rotate refresh token |
| `POST` | `/api/v1/auth/logout` | Revoke refresh token |

### Documents

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/documents/upload` | Upload PDF (multipart) |
| `GET` | `/api/v1/documents` | List user's documents |
| `GET` | `/api/v1/documents/:id` | Get document details |
| `DELETE` | `/api/v1/documents/:id` | Soft-delete document |

### Chat

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/chat` | Create chat session |
| `GET` | `/api/v1/chat` | List chat sessions |
| `GET` | `/api/v1/chat/:sessionId` | Get session + messages |
| `POST` | `/api/v1/chat/:sessionId/query` | Send query & get AI answer |

### ML Service (Internal)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Service health check |
| `POST` | `/process?doc_id=&file_path=` | Index a document |
| `POST` | `/query` | Semantic search + LLM answer |

---

## 🧪 Verification

All three services have been tested and verified:

| Service | Status | Endpoint |
|---|---|---|
| **Frontend** | ✅ Running | `http://localhost:3000` |
| **Backend** | ✅ Running | `http://localhost:4000` → `{"status":"ok"}` |
| **ML Service** | ✅ Running | `http://localhost:8000` → `{"status":"ok","model":"llama3:latest"}` |
| **MongoDB** | ✅ Connected | `mongodb://localhost:27017` |

---

## 📸 Screenshots

### Landing Page
> Premium dark-theme landing page with glassmorphism, gradient accents, animated hero section, and interactive product showcase.

### Dashboard
> Document management interface with upload, search, status tracking, and one-click chat initiation.

### Authentication
> Clean, minimal auth pages with registration and login forms. Features GDPR-ready, local processing, and end-to-end secure badges.

---

## 🗺️ Roadmap

- [x] PDF upload & text extraction
- [x] FAISS vector indexing with Ollama embeddings
- [x] RAG-powered document Q&A
- [x] JWT authentication with refresh token rotation
- [x] Modern animated landing page
- [x] Dashboard with document management
- [x] Chat sessions with citation tracking
- [ ] Multi-document comparison (cross-document analysis)
- [ ] AWS S3 file storage integration
- [ ] Redis caching layer
- [ ] Docker Compose for one-command deployment
- [ ] CI/CD pipelines (GitHub Actions)
- [ ] WebSocket real-time chat streaming
- [ ] Admin panel with user management
- [ ] Document OCR support (scanned PDFs)
- [ ] Export chat history as PDF/Markdown

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the ISC License.

---

<p align="center">
  <strong>Built with ❤️ by <a href="https://github.com/your-username">Janvi Gupta</a></strong>
  <br/>
  <sub>If this project helped you, consider giving it a ⭐</sub>
</p>
