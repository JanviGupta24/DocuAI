# 🚀 DocuMind Pro — Complete Phase-by-Phase Build Plan
# Step-by-Step Instructions for Every Module

> **Read Before Starting**  
> Complete each phase fully. Run every test in the checklist before moving to the next phase.  
> Never commit `.env` files. Always verify package versions on npm before installing.  
> If a test fails, fix it before proceeding — broken foundations break everything downstream.

---

## TABLE OF CONTENTS

- [Phase 0 — Repository & Security Foundation](#phase-0--repository--security-foundation)
- [Phase 1 — Backend API Gateway (Express + TypeScript)](#phase-1--backend-api-gateway-express--typescript)
- [Phase 2 — Frontend (Next.js + Secure Auth)](#phase-2--frontend-nextjs--secure-auth)
- [Phase 3 — ML Service Core (FastAPI + RAG Pipeline)](#phase-3--ml-service-core-fastapi--rag-pipeline)
- [Phase 4 — LangGraph Agentic Workflow](#phase-4--langgraph-agentic-workflow)
- [Phase 5 — Redis CAG + Guardrails + Evaluation](#phase-5--redis-cag--guardrails--evaluation)
- [Phase 6 — Observability, CI/CD & AWS Deployment](#phase-6--observability-cicd--aws-deployment)
- [Master Test Reference](#master-test-reference)
- [Interview Talking Points](#interview-talking-points)

---

## PHASE 0 — Repository & Security Foundation

> ⏱ Estimated time: 1–2 hours  
> ✅ This phase has zero features. It only protects you from catastrophic mistakes.

### Step 0.1 — Create Monorepo Structure

```bash
mkdir documind-pro && cd documind-pro
mkdir frontend backend ml-service docker infra docs
mkdir -p .github/workflows
git init
```

Final structure:
```
documind-pro/
├── frontend/              ← Next.js app
├── backend/               ← Express API Gateway
├── ml-service/            ← FastAPI Python ML Service
├── docker/                ← Dockerfiles per service
├── infra/                 ← AWS CDK / Terraform (Phase 6)
├── docs/
│   ├── DOCUMIND_PRD.md
│   └── DOCUMIND_BUILD_PLAN.md
├── .github/workflows/
├── .gitignore             ← ROOT LEVEL — covers all sub-dirs
├── .cursorignore          ← AI tool index exclusion
└── docker-compose.yml
```

---

### Step 0.2 — Root `.gitignore` (commit this FIRST, before anything else)

Create `.gitignore` at root:

```gitignore
# Dependencies
node_modules/
__pycache__/
*.pyc
venv/
.venv/

# Secrets — NEVER commit real values
.env
.env.*
!.env.example

# Private keys
*.pem
*.key
id_rsa
id_ed25519
*.p12
secrets/

# Build output
dist/
build/
out/
.next/
*.tsbuildinfo

# Logs & coverage
*.log
coverage/
.nyc_output/
.pytest_cache/

# OS noise
.DS_Store
Thumbs.db

# FAISS indexes (large binary files)
*.faiss
*.pkl
indexes/
```

---

### Step 0.3 — `.cursorignore` (prevents AI tools from indexing secrets)

Create `.cursorignore` at root:

```gitignore
.env
.env.*
!.env.example
node_modules/
dist/
build/
*.pem
*.key
secrets/
venv/
.venv/
indexes/
```

---

### Step 0.4 — Backend `.env.example`

Create `backend/.env.example`:

```env
# ── Server ──────────────────────────────────────────────────────
NODE_ENV=development
PORT=4000

# ── Database ─────────────────────────────────────────────────────
MONGODB_URI=mongodb://localhost:27017/documind_dev

# ── JWT (generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
JWT_ACCESS_SECRET=replace_with_64_char_hex_string
JWT_REFRESH_SECRET=replace_with_different_64_char_hex_string
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# ── CORS ─────────────────────────────────────────────────────────
CLIENT_URL=http://localhost:3000
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# ── Encryption (generate with: openssl rand -hex 32)
ENCRYPTION_KEY=replace_with_64_char_hex

# ── ML Service (internal communication)
ML_SERVICE_URL=http://localhost:8000
ML_SERVICE_API_KEY=replace_with_random_32char_string

# ── Redis
REDIS_URL=redis://localhost:6379

# ── AWS S3 (Phase 6)
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=ap-south-1
S3_BUCKET_NAME=documind-uploads-dev

# ── Email
SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_USER=resend
SMTP_PASS=your_api_key
EMAIL_FROM=noreply@yourdomain.com

# ── OpenAI
OPENAI_API_KEY=sk-replace_with_real_key

# ── Monitoring
SENTRY_DSN=https://your_sentry_dsn_here
```

---

### Step 0.5 — ML Service `.env.example`

Create `ml-service/.env.example`:

```env
ML_SERVICE_API_KEY=replace_with_random_32char_string
OPENAI_API_KEY=sk-replace_with_real_key
MONGODB_URI=mongodb://localhost:27017/documind_dev
REDIS_URL=redis://localhost:6379
FAISS_INDEX_DIR=./indexes
ALLOWED_ORIGINS=http://localhost:4000
```

---

### Step 0.6 — Frontend `.env.example`

Create `frontend/.env.example`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

---

### Step 0.7 — Copy `.env.example` to `.env` and fill in real values (local only)

```bash
cp backend/.env.example backend/.env
cp ml-service/.env.example ml-service/.env
cp frontend/.env.example frontend/.env
# Now edit each .env file with real values — these files will NEVER be committed
```

---

### Step 0.8 — Initial Git Commit

```bash
git add .gitignore .cursorignore
git add backend/.env.example ml-service/.env.example frontend/.env.example
git commit -m "chore: project scaffold + security foundation"
```

---

### ✅ Phase 0 Test Checklist

- [ ] `git status` shows NO `.env` files listed as tracked
- [ ] `git log --all --full-history -- "**/.env"` returns empty (no secret ever committed)
- [ ] All three `.env.example` files exist with placeholder comments
- [ ] `.gitignore` exists at project root, covers `node_modules/`, `.env*`, `dist/`, `*.key`
- [ ] `.cursorignore` exists at project root
- [ ] Running `git status` shows only safe files

---

---

## PHASE 1 — Backend API Gateway (Express + TypeScript)

> ⏱ Estimated time: 3–5 days  
> 🎯 Goal: Secure Express server with auth, file upload, and ML service proxy

### Step 1.1 — Initialize Backend

```bash
cd backend
npm init -y

# RULE: Before installing, verify each package on npmjs.com + search for CVEs
npm install express mongoose zod jsonwebtoken bcryptjs helmet cors \
  express-rate-limit express-mongo-sanitize multer winston \
  @sentry/node cookie-parser morgan axios

npm install --save-dev typescript ts-node nodemon \
  @types/express @types/node @types/jsonwebtoken \
  @types/bcryptjs @types/multer @types/cookie-parser @types/cors

# After install, always run:
npm audit
# Fix any high/critical issues before proceeding
```

---

### Step 1.2 — Project Structure

Create this exact folder structure:

```
backend/src/
├── server.ts                    ← Entry: DB connect → listen
├── app.ts                       ← Express: middleware stack + routes
├── config/
│   ├── env.ts                   ← Zod validation — crash on bad config
│   └── db.ts                    ← mongoose.connect
├── middleware/
│   ├── requireAuth.ts           ← JWT verify → attach req.user
│   ├── validate.ts              ← Zod schema factory → 400 on failure
│   ├── upload.middleware.ts     ← multer config (PDF only, 50MB max)
│   └── errorHandler.ts         ← Central error → standard JSON
├── modules/
│   ├── auth/
│   │   ├── auth.routes.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.schema.ts       ← Zod schemas
│   ├── users/
│   │   ├── user.routes.ts
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   └── user.model.ts
│   ├── documents/
│   │   ├── document.routes.ts
│   │   ├── document.controller.ts
│   │   ├── document.service.ts
│   │   └── document.model.ts
│   ├── chat/
│   │   ├── chat.routes.ts
│   │   ├── chat.controller.ts
│   │   ├── chat.service.ts
│   │   └── chatSession.model.ts
│   └── compare/
│       ├── compare.routes.ts
│       └── compare.controller.ts
├── services/
│   └── mlService.ts             ← axios calls to FastAPI
├── utils/
│   ├── jwt.ts                   ← signAccess, signRefresh, verify
│   ├── encryption.ts            ← AES-256-GCM encrypt/decrypt
│   ├── ownershipCheck.ts        ← assertOwnership() helper
│   ├── tokenCompare.ts          ← crypto.timingSafeEqual wrapper
│   ├── response.ts              ← successResponse, errorResponse
│   └── logger.ts                ← Winston logger
└── types/
    └── express.d.ts             ← Augment Request with req.user
```

---

### Step 1.3 — Implement Files in This Order

**Order matters. Each file depends on the one before it.**

#### 1. `src/config/env.ts` — Crash on bad config

```typescript
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.string().transform(Number).default('4000'),
  MONGODB_URI: z.string().url(),
  JWT_ACCESS_SECRET: z.string().min(64),
  JWT_REFRESH_SECRET: z.string().min(64),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  CLIENT_URL: z.string().url(),
  CORS_ORIGINS: z.string(),
  ENCRYPTION_KEY: z.string().length(64),
  ML_SERVICE_URL: z.string().url(),
  ML_SERVICE_API_KEY: z.string().min(32),
  REDIS_URL: z.string(),
  SENTRY_DSN: z.string().optional(),
  OPENAI_API_KEY: z.string().startsWith('sk-').optional(),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}
export const env = parsed.data;
```

**Test immediately:** Remove `MONGODB_URI` from `.env`, run `ts-node src/config/env.ts` → should crash with clear error. Restore it.

---

#### 2. `src/config/db.ts` — MongoDB connection

```typescript
import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../utils/logger';

export const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI);
    logger.info('✅ MongoDB connected');
  } catch (err) {
    logger.error('❌ MongoDB connection failed', { error: err });
    process.exit(1);
  }
};
```

---

#### 3. `src/utils/logger.ts` — Winston (no PII in logs)

```typescript
import winston from 'winston';
import { env } from '../config/env';

export const logger = winston.createLogger({
  level: env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    env.NODE_ENV === 'production'
      ? winston.format.json()
      : winston.format.simple()
  ),
  transports: [new winston.transports.Console()],
});

// RULES: NEVER log passwords, tokens, API keys, raw PII, email content
// GOOD: logger.info('Document uploaded', { docId, fileSize })
// BAD:  logger.info('Login', { email, password })
```

---

#### 4. `src/utils/response.ts` — Standard shapes

```typescript
export const successResponse = (data: any) => ({ success: true, data });

export const errorResponse = (code: string, message: string, fields?: any) => ({
  success: false,
  error: { code, message, ...(fields && { fields }) },
});
```

---

#### 5. `src/utils/jwt.ts` — Token signing

```typescript
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export const signAccess = (userId: string) =>
  jwt.sign({ sub: userId }, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_EXPIRES_IN });

export const signRefresh = (userId: string) =>
  jwt.sign({ sub: userId }, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN });

export const verifyAccess = (token: string) =>
  jwt.verify(token, env.JWT_ACCESS_SECRET) as jwt.JwtPayload;

export const verifyRefresh = (token: string) =>
  jwt.verify(token, env.JWT_REFRESH_SECRET) as jwt.JwtPayload;
```

---

#### 6. `src/utils/encryption.ts` — AES-256-GCM

```typescript
import crypto from 'crypto';
import { env } from '../config/env';

const ALGORITHM = 'aes-256-gcm';
const KEY = Buffer.from(env.ENCRYPTION_KEY, 'hex');

export function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decrypt(payload: string): string {
  const [ivHex, tagHex, encHex] = payload.split(':');
  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
  const dec = Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]);
  return dec.toString('utf8');
}
```

---

#### 7. `src/utils/ownershipCheck.ts` — IDOR prevention

```typescript
import { Model, Types } from 'mongoose';

export async function assertOwnership<T>(
  ModelClass: Model<T>,
  resourceId: string,
  userId: string
): Promise<T> {
  const doc = await ModelClass.findOne({
    _id: new Types.ObjectId(resourceId),
    userId: new Types.ObjectId(userId),
    isDeleted: false,
  });
  if (!doc) {
    // Always 404, never 403 — never confirm the resource exists to wrong user
    const err: any = new Error('Resource not found');
    err.statusCode = 404;
    err.code = 'NOT_FOUND';
    throw err;
  }
  return doc;
}
```

---

#### 8. `src/middleware/requireAuth.ts`

```typescript
import { Request, Response, NextFunction } from 'express';
import { verifyAccess } from '../utils/jwt';
import { errorResponse } from '../utils/response';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json(errorResponse('UNAUTHORIZED', 'No token provided'));
  }
  try {
    const payload = verifyAccess(header.split(' ')[1]);
    req.user = { _id: payload.sub as string };
    next();
  } catch (err: any) {
    const code = err.name === 'TokenExpiredError' ? 'TOKEN_EXPIRED' : 'TOKEN_INVALID';
    return res.status(401).json(errorResponse(code, 'Invalid or expired token'));
  }
};
```

---

#### 9. `src/middleware/validate.ts` — Zod request validation

```typescript
import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { errorResponse } from '../utils/response';

export const validate = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const fields = result.error.flatten().fieldErrors;
    return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Validation failed', fields));
  }
  req.body = result.data;
  next();
};
```

---

#### 10. `src/middleware/upload.middleware.ts` — Secure file upload

```typescript
import multer from 'multer';
import path from 'path';
import crypto from 'crypto';
import fs from 'fs';

const UPLOAD_DIR = path.join(__dirname, '../../uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOAD_DIR),
  filename: (_, file, cb) => {
    // Never use original filename directly — prevent path traversal
    const safeName = `${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname)}`;
    cb(null, safeName);
  },
});

const fileFilter = (_: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (file.mimetype !== 'application/pdf') {
    return cb(new Error('Only PDF files are allowed'));
  }
  cb(null, true);
};

export const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024, files: 5 },  // 50MB, max 5 files
  fileFilter,
});
```

---

#### 11. `src/modules/users/user.model.ts` — Mongoose model with security fields

```typescript
import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  email:             { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash:      { type: String },
  name:              { type: String, required: true },
  role:              { type: String, enum: ['user', 'admin'], default: 'user' },
  refreshTokenHash:  { type: String },           // bcrypt hash only
  loginAttempts:     { type: Number, default: 0 },
  lockUntil:         { type: Date },
  isDeleted:         { type: Boolean, default: false },
  deletedAt:         { type: Date },
}, { timestamps: true });

// Never return sensitive fields to the client
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.refreshTokenHash;
  delete obj.loginAttempts;
  delete obj.lockUntil;
  return obj;
};

export const User = mongoose.model('User', userSchema);
```

---

#### 12. `src/modules/documents/document.model.ts`

```typescript
import mongoose, { Schema } from 'mongoose';

const documentSchema = new Schema({
  userId:          { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  filename:        { type: String, required: true },   // sanitized system filename
  originalName:    { type: String, required: true },   // display only
  s3Key:           { type: String },
  localPath:       { type: String },
  mimeType:        { type: String, required: true },
  fileSize:        { type: Number, required: true },
  status:          { type: String, enum: ['uploaded','processing','ready','failed'], default: 'uploaded' },
  chunkCount:      { type: Number, default: 0 },
  faissIndexPath:  { type: String },
  isDeleted:       { type: Boolean, default: false },
  deletedAt:       { type: Date },
}, { timestamps: true });

documentSchema.index({ userId: 1, isDeleted: 1 });

export const Document = mongoose.model('Document', documentSchema);
```

---

#### 13. `src/modules/chat/chatSession.model.ts`

```typescript
import mongoose, { Schema } from 'mongoose';

const citationSchema = new Schema({
  chunkId:    Schema.Types.ObjectId,
  docId:      Schema.Types.ObjectId,
  docName:    String,
  pageNumber: Number,
  chunkText:  String,
  confidence: Number,
}, { _id: false });

const messageSchema = new Schema({
  role:      { type: String, enum: ['user', 'assistant'], required: true },
  content:   { type: String, required: true },
  citations: [citationSchema],
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const chatSessionSchema = new Schema({
  userId:    { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  docIds:    [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  title:     { type: String },
  messages:  [messageSchema],
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

export const ChatSession = mongoose.model('ChatSession', chatSessionSchema);
```

---

#### 14. Auth Service — Full secure implementation

Create `src/modules/auth/auth.service.ts`:

**Covers:**
- Register with duplicate detection (generic message — never confirm email exists)
- Login with account lockout (5 attempts → 15 min lock)
- Refresh token: bcrypt hashed in DB + rotation + breach detection (reuse → revoke all)
- Logout: clears DB hash + cookie

```typescript
import bcrypt from 'bcryptjs';
import { User } from '../users/user.model';
import { signAccess, signRefresh, verifyRefresh } from '../../utils/jwt';

const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

export async function registerUser(email: string, password: string, name: string) {
  const existing = await User.findOne({ email });
  if (existing) {
    // Generic error — never confirm whether email is registered
    throw Object.assign(new Error('Registration failed'), { code: 'CONFLICT', status: 409 });
  }
  const passwordHash = await bcrypt.hash(password, 12);
  return User.create({ email, passwordHash, name });
}

export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ email, isDeleted: false });

  if (user?.lockUntil && user.lockUntil > new Date()) {
    throw Object.assign(new Error('Account temporarily locked. Try again later.'), { code: 'ACCOUNT_LOCKED', status: 403 });
  }

  const isValid = user?.passwordHash && await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    if (user) {
      const attempts = (user.loginAttempts || 0) + 1;
      const update: any = { loginAttempts: attempts };
      if (attempts >= MAX_ATTEMPTS) {
        update.lockUntil = new Date(Date.now() + LOCK_MS);
        update.loginAttempts = 0;
      }
      await User.updateOne({ _id: user._id }, update);
    }
    throw Object.assign(new Error('Invalid credentials'), { code: 'INVALID_CREDENTIALS', status: 401 });
  }

  await User.updateOne({ _id: user!._id }, { loginAttempts: 0, $unset: { lockUntil: '' } });

  const accessToken = signAccess(user!._id.toString());
  const refreshToken = signRefresh(user!._id.toString());
  const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
  await User.updateOne({ _id: user!._id }, { refreshTokenHash });

  return { user, accessToken, refreshToken };
}

export async function rotateRefreshToken(oldToken: string) {
  let payload: any;
  try {
    payload = verifyRefresh(oldToken);
  } catch {
    throw Object.assign(new Error('Invalid refresh token'), { code: 'REFRESH_TOKEN_INVALID', status: 401 });
  }

  const user = await User.findById(payload.sub);

  if (!user?.refreshTokenHash) {
    // Token reuse detected — this is a breach signal, revoke everything
    if (user) await User.updateOne({ _id: user._id }, { $unset: { refreshTokenHash: '' } });
    throw Object.assign(new Error('Refresh token reuse detected — all sessions revoked'), { code: 'REFRESH_TOKEN_INVALID', status: 401 });
  }

  const isValid = await bcrypt.compare(oldToken, user.refreshTokenHash);
  if (!isValid) {
    await User.updateOne({ _id: user._id }, { $unset: { refreshTokenHash: '' } });
    throw Object.assign(new Error('Invalid refresh token'), { code: 'REFRESH_TOKEN_INVALID', status: 401 });
  }

  const newAccessToken = signAccess(user._id.toString());
  const newRefreshToken = signRefresh(user._id.toString());
  const newHash = await bcrypt.hash(newRefreshToken, 10);
  await User.updateOne({ _id: user._id }, { refreshTokenHash: newHash });

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
}

export async function logoutUser(userId: string) {
  await User.updateOne({ _id: userId }, { $unset: { refreshTokenHash: '' } });
}
```

---

#### 15. `src/app.ts` — Middleware stack (order is security-critical)

```typescript
import * as Sentry from '@sentry/node';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// 1. Sentry — must be first
Sentry.init({
  dsn: env.SENTRY_DSN,
  environment: env.NODE_ENV,
  beforeSend(event) {
    if (event.request?.cookies) delete event.request.cookies;
    if (event.request?.headers?.authorization) event.request.headers.authorization = '[REDACTED]';
    return event;
  },
});
app.use(Sentry.Handlers.requestHandler());

// 2. Security headers
app.use(helmet());

// 3. CORS — explicit origins only, never '*' with credentials
app.use(cors({
  origin: env.CORS_ORIGINS.split(',').map(o => o.trim()),
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
}));

// 4. Body parsing
app.use(express.json({ limit: '10kb' }));     // 10kb limit prevents payload bombs
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// 5. NoSQL injection prevention
app.use(mongoSanitize());

// 6. HTTP logging
if (env.NODE_ENV === 'development') app.use(morgan('dev'));

// 7. Health checks — BEFORE rate limiter (platform probes shouldn't be throttled)
app.get('/health', (_, res) => res.status(200).json({ status: 'ok' }));
app.get('/ready', async (_, res) => {
  const mongoose = require('mongoose');
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'unavailable' });
});

// 8. Rate limiters
const globalLimiter = rateLimit({ windowMs: 60_000, max: 100, standardHeaders: true, legacyHeaders: false });
app.use('/api', globalLimiter);

const authLimiter = rateLimit({ windowMs: 60_000, max: 10, skipSuccessfulRequests: true });
app.use('/api/v1/auth', authLimiter);

const uploadLimiter = rateLimit({ windowMs: 60_000, max: 5 });
app.use('/api/v1/documents/upload', uploadLimiter);

const queryLimiter = rateLimit({ windowMs: 60_000, max: 20, keyGenerator: (req: any) => req.user?._id || req.ip });
app.use('/api/v1/chat', queryLimiter);

// 9. Routes (import after all middleware)
// app.use('/api/v1', router);

// 10. Sentry error handler
app.use(Sentry.Handlers.errorHandler());

// 11. Central error handler — always last
app.use(errorHandler);

export { app };
```

---

#### 16. Wire up all routes in `src/routes/index.ts`

Connect:
- `POST /auth/register` → `auth.controller.register`
- `POST /auth/login` → `auth.controller.login`
- `POST /auth/refresh` → `auth.controller.refresh`
- `POST /auth/logout` → `requireAuth` → `auth.controller.logout`
- `GET /users/me` → `requireAuth` → `user.controller.getMe`
- `POST /documents/upload` → `requireAuth` → `uploadMiddleware.array('files', 5)` → `document.controller.upload`
- `GET /documents` → `requireAuth` → `document.controller.list`
- `GET /documents/:id` → `requireAuth` → `document.controller.getOne`
- `DELETE /documents/:id` → `requireAuth` → `document.controller.remove`
- `POST /chat` → `requireAuth` → `chat.controller.query`
- `GET /chat` → `requireAuth` → `chat.controller.listSessions`
- `GET /chat/:sessionId` → `requireAuth` → `chat.controller.getSession`
- `POST /compare` → `requireAuth` → `compare.controller.compare`

---

### ✅ Phase 1 Test Checklist (Postman — test every single item)

- [ ] `npm audit` → 0 high/critical vulnerabilities
- [ ] Remove `JWT_ACCESS_SECRET` from `.env` → server crashes at startup with clear message
- [ ] `POST /api/v1/auth/register` with valid data → 201, user in MongoDB
- [ ] `POST /api/v1/auth/register` same email again → 409 CONFLICT (generic message)
- [ ] `POST /api/v1/auth/login` valid → 200, `accessToken` in body, `refreshToken` cookie is HttpOnly
- [ ] Check cookie in Postman → `Secure`, `HttpOnly`, `SameSite=Strict`
- [ ] `POST /api/v1/auth/login` 5 wrong passwords → 403 ACCOUNT_LOCKED on 6th attempt
- [ ] `GET /api/v1/documents` without token → 401 UNAUTHORIZED
- [ ] `GET /api/v1/documents` with expired token → 401 TOKEN_EXPIRED
- [ ] `POST /api/v1/auth/refresh` → new accessToken + new refreshToken cookie
- [ ] Use old refresh token after rotation → 401 REFRESH_TOKEN_INVALID (all sessions revoked)
- [ ] `POST /api/v1/auth/logout` → 200, cookie cleared, DB hash deleted
- [ ] `GET /api/v1/documents` after logout → 401
- [ ] NoSQL injection: body `{"email":{"$gt":""}}` → 200 with sanitized (empty result, no data leak)
- [ ] Upload PDF → 201, document in MongoDB with status `uploaded` then `ready`
- [ ] Upload `.txt` file → 400 INVALID_FILE_TYPE
- [ ] `GET /health` → 200 with no auth required
- [ ] 11+ auth requests in 1 minute → 429 RATE_LIMIT_EXCEEDED
- [ ] Check MongoDB: `passwordHash` is bcrypt string, never plaintext

---

---

## PHASE 2 — Frontend (Next.js + Secure Auth)

> ⏱ Estimated time: 3–4 days  
> 🎯 Goal: Build all UI pages with secure token handling and file upload

### Step 2.1 — Initialize Next.js

```bash
cd frontend
npx create-next-app@latest . --typescript --tailwind --app
npm install axios zustand react-dropzone react-hook-form zod @hookform/resolvers dompurify
npm install --save-dev @types/dompurify
npm audit   # fix anything high/critical
```

---

### Step 2.2 — Frontend File Structure

```
frontend/src/
├── app/
│   ├── layout.tsx               ← Root layout with AuthProvider
│   ├── page.tsx                 ← Landing page
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/page.tsx
│   ├── upload/page.tsx
│   ├── chat/[sessionId]/page.tsx
│   ├── compare/page.tsx
│   └── settings/page.tsx
├── lib/
│   ├── env.ts                   ← Zod env validation
│   ├── auth/
│   │   ├── AuthProvider.tsx
│   │   └── tokenStore.ts        ← Access token in MEMORY ONLY
│   └── api/
│       ├── client.ts            ← Axios + single-flight refresh interceptor
│       └── refreshClient.ts     ← Separate instance, no interceptors
├── components/
│   ├── RequireAuth.tsx          ← Route guard
│   ├── ErrorBoundary.tsx
│   ├── FileUploader.tsx
│   ├── ChatWindow.tsx
│   ├── CitationCard.tsx
│   ├── DocumentSidebar.tsx
│   └── CompareView.tsx
├── features/
│   ├── documents/
│   │   ├── api.ts               ← TanStack Query hooks
│   │   └── types.ts
│   ├── chat/
│   │   ├── api.ts
│   │   └── types.ts
│   └── compare/
│       └── api.ts
└── utils/
    ├── sanitize.ts              ← DOMPurify wrapper
    └── fileValidation.ts        ← Client-side file checks
```

---

### Step 2.3 — Implement Files in This Order

#### 1. `src/lib/env.ts` — Validate env at startup

```typescript
import { z } from 'zod';

const schema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
});

const parsed = schema.safeParse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

if (!parsed.success) {
  throw new Error('Frontend env misconfigured: ' + JSON.stringify(parsed.error.flatten()));
}

export const clientEnv = parsed.data;
```

---

#### 2. `src/lib/auth/tokenStore.ts` — Access token in MEMORY ONLY

```typescript
let _token: string | null = null;

export const tokenStore = {
  get: () => _token,
  set: (t: string) => { _token = t; },
  clear: () => { _token = null; },
};

// ❌ NEVER: localStorage.setItem('accessToken', token)
// ❌ NEVER: sessionStorage.setItem('accessToken', token)
// ✅ ALWAYS: tokenStore.set(token)
```

---

#### 3. `src/lib/api/refreshClient.ts` — No interceptors (prevents infinite loop)

```typescript
import axios from 'axios';
import { clientEnv } from '../env';

export const refreshClient = axios.create({
  baseURL: clientEnv.NEXT_PUBLIC_API_BASE_URL + '/api/v1',
  withCredentials: true,    // sends HttpOnly refresh cookie
});
// NO response interceptors — this is intentional to prevent infinite refresh loops
```

---

#### 4. `src/lib/api/client.ts` — Main Axios client with single-flight refresh

```typescript
import axios from 'axios';
import { tokenStore } from '../auth/tokenStore';
import { refreshClient } from './refreshClient';
import { clientEnv } from '../env';

export const client = axios.create({
  baseURL: clientEnv.NEXT_PUBLIC_API_BASE_URL + '/api/v1',
  withCredentials: true,
  timeout: 30_000,
});

// Attach access token to every request
client.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Single-flight refresh — prevents race conditions on 401
let isRefreshing = false;
let refreshQueue: Array<{ resolve: (t: string) => void; reject: (e: any) => void }> = [];

client.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (
      error.response?.status === 401 &&
      error.response?.data?.error?.code === 'TOKEN_EXPIRED' &&
      !original._retry
    ) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshQueue.push({ resolve, reject });
        }).then((token) => {
          original.headers.Authorization = `Bearer ${token}`;
          return client(original);
        });
      }

      isRefreshing = true;
      try {
        const { data } = await refreshClient.post('/auth/refresh');
        const newToken = data.data.accessToken;
        tokenStore.set(newToken);
        refreshQueue.forEach((p) => p.resolve(newToken));
        refreshQueue = [];
        original.headers.Authorization = `Bearer ${newToken}`;
        return client(original);
      } catch (err) {
        refreshQueue.forEach((p) => p.reject(err));
        refreshQueue = [];
        tokenStore.clear();
        window.location.href = '/login';
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);
```

---

#### 5. `src/lib/auth/AuthProvider.tsx` — Session bootstrap

```typescript
'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { client } from '../api/client';
import { refreshClient } from '../api/refreshClient';
import { tokenStore } from './tokenStore';

interface AuthContextType {
  user: any;
  loading: boolean;
  login: (accessToken: string, user: any) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // Restore session via HttpOnly refresh cookie
        const { data: refreshData } = await refreshClient.post('/auth/refresh');
        tokenStore.set(refreshData.data.accessToken);
        const { data: meData } = await client.get('/users/me');
        setUser(meData.data);
      } catch {
        // No valid session — stay logged out silently
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = (accessToken: string, userData: any) => {
    tokenStore.set(accessToken);
    setUser(userData);
  };

  const logout = async () => {
    try { await client.post('/auth/logout'); } catch { /* ignore */ }
    tokenStore.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {loading ? <div className="flex h-screen items-center justify-center">Loading...</div> : children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
```

---

#### 6. `src/components/RequireAuth.tsx` — Route protection

```typescript
'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '../lib/auth/AuthProvider';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [user, loading, router]);

  if (loading || !user) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  return <>{children}</>;
}
```

---

#### 7. `src/utils/sanitize.ts` — DOMPurify for user content

```typescript
import DOMPurify from 'dompurify';

export function sanitizeHTML(dirty: string): string {
  if (typeof window === 'undefined') return dirty;
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: [],
  });
}

// Usage: <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(userContent) }} />
// NEVER: <div dangerouslySetInnerHTML={{ __html: userContent }} />
```

---

#### 8. `src/utils/fileValidation.ts` — Client-side validation

```typescript
const ALLOWED_TYPES = ['application/pdf'];
const MAX_SIZE_BYTES = 50 * 1024 * 1024;  // 50MB

export function validateFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) return 'Only PDF files are allowed';
  if (file.size > MAX_SIZE_BYTES) return 'File must be under 50MB';
  return null;
}
```

---

#### 9. Build UI Pages

**Register Page** (`/register`):
- React Hook Form + Zod schema validation
- Fields: name, email, password, confirmPassword
- On success: auto-login → redirect to `/dashboard`
- Never show raw API errors

**Login Page** (`/login`):
- Email + password fields
- On success: `login(accessToken, user)` → redirect to `/dashboard`
- Show friendly error for ACCOUNT_LOCKED

**Dashboard** (`/dashboard`):
- RequireAuth wrapper
- List of uploaded documents (status badges)
- List of chat sessions
- Stats: total docs, total queries today

**Upload Page** (`/upload`):
- RequireAuth wrapper
- Drag-and-drop zone (react-dropzone)
- Client-side validation before upload
- Upload progress bar
- Status polling after upload (Uploaded → Processing → Ready)

**Chat Page** (`/chat/[sessionId]`):
- RequireAuth wrapper
- DocumentSidebar with checkbox multi-select
- ChatWindow: message bubbles, loading indicator
- CitationCard: doc name, page, confidence, chunk text preview

**Compare Page** (`/compare`):
- RequireAuth wrapper
- Select 2+ documents
- Side-by-side comparison output (similarities, differences, summary)

---

### ✅ Phase 2 Test Checklist

- [ ] DevTools → Application → Local Storage → NO access token stored
- [ ] DevTools → Application → Cookies → `refreshToken` is HttpOnly (cannot read via `document.cookie`)
- [ ] Hard refresh browser → session restores automatically (no re-login required)
- [ ] Wait 15 minutes → next API call auto-refreshes without user noticing
- [ ] Logout → protected pages redirect to `/login`
- [ ] Upload non-PDF → error shown client-side before network request sent
- [ ] Upload 60MB file → error shown client-side before network request sent
- [ ] Register → dashboard redirect → refresh → still logged in
- [ ] Open 3 tabs, let token expire, make request in all 3 → exactly 1 refresh call (single-flight)
- [ ] Search browser console for "token" → nothing sensitive logged

---

---

## PHASE 3 — ML Service Core (FastAPI + RAG Pipeline)

> ⏱ Estimated time: 4–6 days  
> 🎯 Goal: Complete document ingestion and question answering pipeline

### Step 3.1 — Initialize Python Environment

```bash
cd ml-service
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

pip install fastapi uvicorn langchain langchain-community langchain-openai \
  sentence-transformers faiss-cpu pymupdf pydantic redis pymongo \
  python-multipart openai tiktoken pydantic-settings \
  prometheus-fastapi-instrumentator

pip freeze > requirements.txt
```

---

### Step 3.2 — ML Service Folder Structure

```
ml-service/
├── app/
│   ├── main.py                    ← FastAPI app + middleware
│   ├── config.py                  ← Pydantic settings (from .env)
│   ├── routers/
│   │   ├── ingest.py              ← POST /ingest
│   │   ├── query.py               ← POST /query
│   │   ├── compare.py             ← POST /compare
│   │   └── health.py              ← GET /health
│   ├── middleware/
│   │   └── auth.py                ← Internal API key check
│   ├── pipeline/
│   │   ├── parser.py              ← PDF → pages
│   │   ├── chunker.py             ← pages → chunks
│   │   ├── embedder.py            ← chunks → vectors
│   │   ├── indexer.py             ← vectors → FAISS
│   │   ├── retriever.py           ← MMR retrieval
│   │   ├── reranker.py            ← cross-encoder
│   │   └── generator.py          ← LLM call + citations
│   ├── cache/
│   │   └── redis_cache.py
│   ├── guardrails/
│   │   ├── validator.py
│   │   └── hallucination.py
│   └── schemas.py                 ← Pydantic request/response models
├── indexes/                       ← FAISS index files (gitignored)
├── uploads/                       ← Temporary file storage (gitignored)
├── tests/
│   ├── test_parser.py
│   ├── test_chunker.py
│   ├── test_retriever.py
│   └── test_reranker.py
└── requirements.txt
```

---

### Step 3.3 — Implement Pipeline Components in Order

**Always implement the component → write a test → verify it works → move to next.**

#### 1. `app/config.py` — Settings from `.env`

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    ML_SERVICE_API_KEY: str
    OPENAI_API_KEY: str = ""
    MONGODB_URI: str
    REDIS_URL: str
    FAISS_INDEX_DIR: str = "./indexes"
    ALLOWED_ORIGINS: str = "http://localhost:4000"

    class Config:
        env_file = ".env"

settings = Settings()
```

---

#### 2. `app/middleware/auth.py` — Internal API key validation

```python
from fastapi import Header, HTTPException
from app.config import settings

async def verify_internal_key(x_internal_api_key: str = Header(...)):
    if x_internal_api_key != settings.ML_SERVICE_API_KEY:
        raise HTTPException(status_code=403, detail="Forbidden")
```

---

#### 3. `app/pipeline/parser.py` — PDF → pages

```python
import fitz  # PyMuPDF
import os

SAFE_DIR = os.path.abspath("./uploads")

def parse_pdf(file_path: str) -> list[dict]:
    abs_path = os.path.abspath(file_path)
    if not abs_path.startswith(SAFE_DIR):
        raise ValueError("Path traversal attempt")
    if not abs_path.endswith('.pdf'):
        raise ValueError("Not a PDF file")

    doc = fitz.open(abs_path)
    pages = []
    for i, page in enumerate(doc):
        text = page.get_text().replace('\x00', '').strip()
        if text:
            pages.append({"page": i + 1, "text": text})
    doc.close()
    return pages
```

**Test:** `parse_pdf("uploads/test.pdf")` → list of dicts with page + text.

---

#### 4. `app/pipeline/chunker.py` — Pages → chunks

```python
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separators=["\n\n", "\n", " ", ""],
)

def chunk_pages(pages: list[dict], doc_id: str) -> list[dict]:
    chunks = []
    for page in pages:
        texts = splitter.split_text(page["text"])
        for i, text in enumerate(texts):
            chunks.append({
                "doc_id": doc_id,
                "page_number": page["page"],
                "chunk_index": i,
                "text": text,
            })
    return chunks
```

**Test:** Pass a 3-page text → verify no chunk > 1000 chars, overlap exists between consecutive chunks.

---

#### 5. `app/pipeline/embedder.py` — Chunks → vectors

```python
from sentence_transformers import SentenceTransformer
import numpy as np

# Load once at module level — not on every request
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")

def embed_texts(texts: list[str]) -> np.ndarray:
    return model.encode(texts, batch_size=64, show_progress_bar=False)

def embed_query(query: str) -> np.ndarray:
    return model.encode([query])[0]
```

**Test:** `embed_texts(["hello", "world"])` → shape (2, 384).

---

#### 6. `app/pipeline/indexer.py` — Vectors → FAISS index

```python
import faiss
import numpy as np
import pickle
import os
from app.config import settings

def save_index(doc_id: str, embeddings: np.ndarray, metadata: list[dict]) -> str:
    os.makedirs(settings.FAISS_INDEX_DIR, exist_ok=True)

    index = faiss.IndexFlatL2(embeddings.shape[1])
    faiss.normalize_L2(embeddings.astype('float32'))
    index.add(embeddings.astype('float32'))

    idx_path = os.path.join(settings.FAISS_INDEX_DIR, f"{doc_id}.faiss")
    meta_path = os.path.join(settings.FAISS_INDEX_DIR, f"{doc_id}.pkl")

    faiss.write_index(index, idx_path)
    with open(meta_path, 'wb') as f:
        pickle.dump(metadata, f)

    return idx_path

def load_index(doc_id: str):
    idx_path = os.path.join(settings.FAISS_INDEX_DIR, f"{doc_id}.faiss")
    meta_path = os.path.join(settings.FAISS_INDEX_DIR, f"{doc_id}.pkl")

    if not os.path.exists(idx_path):
        raise FileNotFoundError(f"Index not found for doc {doc_id}")

    index = faiss.read_index(idx_path)
    with open(meta_path, 'rb') as f:
        metadata = pickle.load(f)

    return index, metadata
```

**Test:** Save index → load index → verify same number of vectors.

---

#### 7. `app/pipeline/retriever.py` — MMR retrieval

```python
import numpy as np
from app.pipeline.embedder import embed_query
from app.pipeline.indexer import load_index

def retrieve_mmr(query: str, doc_ids: list[str], top_k: int = 5, fetch_k: int = 20, lambda_mult: float = 0.7) -> list[dict]:
    query_vec = embed_query(query).astype('float32')
    query_vec = query_vec / np.linalg.norm(query_vec)

    all_candidates = []
    for doc_id in doc_ids:
        try:
            index, metadata = load_index(doc_id)
            distances, indices = index.search(query_vec.reshape(1, -1), min(fetch_k, index.ntotal))
            for dist, idx in zip(distances[0], indices[0]):
                if idx != -1:
                    chunk = metadata[idx].copy()
                    chunk['similarity'] = float(1 - dist)
                    all_candidates.append(chunk)
        except FileNotFoundError:
            continue

    if not all_candidates:
        return []

    # MMR selection
    selected = []
    remaining = all_candidates.copy()

    # First: pick most similar
    remaining.sort(key=lambda x: x['similarity'], reverse=True)
    selected.append(remaining.pop(0))

    while len(selected) < top_k and remaining:
        best_score = -1
        best_idx = 0
        for i, candidate in enumerate(remaining):
            relevance = candidate['similarity']
            redundancy = max(
                _text_similarity(candidate['text'], s['text']) for s in selected
            )
            score = lambda_mult * relevance - (1 - lambda_mult) * redundancy
            if score > best_score:
                best_score = score
                best_idx = i
        selected.append(remaining.pop(best_idx))

    return selected

def _text_similarity(a: str, b: str) -> float:
    a_words = set(a.lower().split())
    b_words = set(b.lower().split())
    if not a_words or not b_words:
        return 0.0
    return len(a_words & b_words) / len(a_words | b_words)
```

**Test:** Given 10 chunks about 3 different topics, verify returned 5 have variety across topics.

---

#### 8. `app/pipeline/reranker.py` — Cross-encoder scoring

```python
from sentence_transformers import CrossEncoder

reranker_model = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")

def rerank(query: str, chunks: list[dict], top_n: int = 3) -> list[dict]:
    if not chunks:
        return []

    pairs = [(query, chunk['text']) for chunk in chunks]
    scores = reranker_model.predict(pairs)

    for chunk, score in zip(chunks, scores):
        chunk['confidence'] = float(score)

    chunks.sort(key=lambda x: x['confidence'], reverse=True)
    return chunks[:top_n]
```

**Test:** Pass query + 5 chunks where one is clearly most relevant → verify it's ranked #1.

---

#### 9. `app/pipeline/generator.py` — LLM call with citations

```python
from openai import OpenAI
from app.config import settings

client = OpenAI(api_key=settings.OPENAI_API_KEY)

SYSTEM_PROMPT = """You are a document assistant. Answer the user's question ONLY using the provided context.
If the answer is not in the context, say: "I could not find relevant information in the provided documents."
Always cite which document and page you used for each fact."""

def generate_answer(query: str, chunks: list[dict]) -> dict:
    context = ""
    for i, chunk in enumerate(chunks):
        context += f"\n[Source {i+1}: {chunk.get('doc_id', 'Unknown')}, Page {chunk.get('page_number', '?')}]\n{chunk['text']}\n"

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {query}"},
        ],
        max_tokens=1000,
        temperature=0,
    )

    answer = response.choices[0].message.content

    citations = [{
        "doc_id": chunk.get("doc_id"),
        "page_number": chunk.get("page_number"),
        "chunk_text": chunk["text"][:300],
        "confidence": chunk.get("confidence", 0),
    } for chunk in chunks]

    return {"answer": answer, "citations": citations}
```

**Test:** Ingest a 5-page PDF, ask a question from page 3, verify answer references page 3.

---

#### 10. Wire up `app/routers/ingest.py` and `app/routers/query.py`

**`/ingest`** (POST):
1. Receive `{docId, filePath}` from backend
2. Call `parse_pdf(filePath)` → pages
3. Call `chunk_pages(pages, docId)` → chunks
4. Call `embed_texts([c['text'] for c in chunks])` → vectors
5. Call `save_index(docId, vectors, chunks)` → index saved
6. Store chunk metadata in MongoDB
7. Update document status to `ready`

**`/query`** (POST):
1. Receive `{query, docIds, sessionId}`
2. Check Redis cache → if hit, return cached response
3. Call `retrieve_mmr(query, docIds)` → candidates
4. Call `rerank(query, candidates)` → top 3
5. Call `generate_answer(query, top3)` → answer + citations
6. Store in Redis cache
7. Return response

---

### ✅ Phase 3 Test Checklist

- [ ] Direct call to ML service without `X-Internal-API-Key` header → 403 Forbidden
- [ ] Path traversal test: `filePath: "../../etc/passwd"` → 500 ValueError
- [ ] Parse a 10-page PDF → 10 page entries with non-empty text
- [ ] Chunk 5000-char text → all chunks ≤ 1000 chars, overlap visible
- [ ] Embed 3 texts → numpy array of shape (3, 384)
- [ ] Save FAISS index for docId "abc" → `indexes/abc.faiss` file exists
- [ ] Load index and query → returns top K results
- [ ] Re-ranker: most relevant chunk ranked #1
- [ ] Full pipeline: upload PDF → query → answer has citations with page numbers
- [ ] Query with no answer in document → graceful "could not find" response (not hallucination)

---

---

## PHASE 4 — LangGraph Agentic Workflow

> ⏱ Estimated time: 2–3 days  
> 🎯 Goal: Replace simple pipeline with stateful graph + query rewriting + retry logic

### Step 4.1 — Install LangGraph

```bash
pip install langgraph
```

---

### Step 4.2 — Define AgentState

Create `app/pipeline/agent_state.py`:

```python
from typing import TypedDict, List, Dict, Any, Optional

class AgentState(TypedDict):
    original_query:   str
    rewritten_query:  str
    doc_ids:          List[str]
    session_id:       str
    chat_history:     List[Dict]
    retrieved_chunks: List[Dict]
    reranked_chunks:  List[Dict]
    context:          str
    answer:           str
    citations:        List[Dict]
    is_valid:         bool
    retry_count:      int
    error:            Optional[str]
```

---

### Step 4.3 — Implement Each Node

Create `app/pipeline/graph_nodes.py`:

```python
from app.config import settings
from app.pipeline.embedder import embed_query
from app.pipeline.retriever import retrieve_mmr
from app.pipeline.reranker import rerank
from app.pipeline.generator import generate_answer
from openai import OpenAI

client = OpenAI(api_key=settings.OPENAI_API_KEY)

def query_rewriter_node(state: dict) -> dict:
    """Rewrite vague query to be specific and retrieval-friendly."""
    try:
        history_str = ""
        for msg in state.get("chat_history", [])[-4:]:
            history_str += f"{msg['role']}: {msg['content']}\n"

        prompt = f"""Previous conversation:
{history_str}

Current query: {state['original_query']}

Rewrite the query to be specific and self-contained. Resolve any pronouns.
Return ONLY the rewritten query, nothing else."""

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=200,
            temperature=0,
        )
        rewritten = response.choices[0].message.content.strip()
        return {**state, "rewritten_query": rewritten}
    except Exception:
        return {**state, "rewritten_query": state["original_query"]}  # Fallback


def retriever_node(state: dict) -> dict:
    """MMR retrieval across all selected documents."""
    query = state["rewritten_query"] if state.get("retry_count", 0) == 0 else state["original_query"]
    chunks = retrieve_mmr(query, state["doc_ids"])
    return {**state, "retrieved_chunks": chunks}


def reranker_node(state: dict) -> dict:
    """Cross-encoder re-ranking."""
    reranked = rerank(state["rewritten_query"], state["retrieved_chunks"])
    return {**state, "reranked_chunks": reranked}


def context_builder_node(state: dict) -> dict:
    """Format top chunks into LLM-ready context."""
    context = ""
    for i, chunk in enumerate(state["reranked_chunks"]):
        context += f"\n[Source {i+1} — Page {chunk.get('page_number', '?')}]\n{chunk['text']}\n"
    return {**state, "context": context}


def generator_node(state: dict) -> dict:
    """LLM answer generation with citations."""
    result = generate_answer(state["rewritten_query"], state["reranked_chunks"])
    return {**state, "answer": result["answer"], "citations": result["citations"]}


def validator_node(state: dict) -> dict:
    """Check if answer is grounded in context."""
    if not state["answer"] or len(state["answer"].strip()) < 10:
        return {**state, "is_valid": False}
    if not state["citations"]:
        return {**state, "is_valid": False}

    prompt = f"""Context: {state['context'][:3000]}

Answer: {state['answer']}

Is every factual claim in the answer supported by the context above?
Reply with VALID or INVALID only."""

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=10,
            temperature=0,
        )
        result = response.choices[0].message.content.strip().upper()
        return {**state, "is_valid": result == "VALID"}
    except Exception:
        return {**state, "is_valid": True}  # On judge failure, assume valid
```

---

### Step 4.4 — Wire the Graph

Create `app/pipeline/graph.py`:

```python
from langgraph.graph import StateGraph, END
from app.pipeline.agent_state import AgentState
from app.pipeline.graph_nodes import (
    query_rewriter_node, retriever_node, reranker_node,
    context_builder_node, generator_node, validator_node
)

SAFE_FALLBACK = "I could not find reliable information in the provided documents. Please try rephrasing your question."

def should_retry(state: dict) -> str:
    if state["is_valid"]:
        return "end"
    if state.get("retry_count", 0) < 1:
        return "retry"
    return "fallback"

def fallback_node(state: dict) -> dict:
    return {**state, "answer": SAFE_FALLBACK, "citations": [], "is_valid": True}

def increment_retry(state: dict) -> dict:
    return {**state, "retry_count": state.get("retry_count", 0) + 1}

workflow = StateGraph(AgentState)

workflow.add_node("rewrite", query_rewriter_node)
workflow.add_node("retrieve", retriever_node)
workflow.add_node("rerank", reranker_node)
workflow.add_node("build_context", context_builder_node)
workflow.add_node("generate", generator_node)
workflow.add_node("validate", validator_node)
workflow.add_node("increment_retry", increment_retry)
workflow.add_node("fallback", fallback_node)

workflow.set_entry_point("rewrite")
workflow.add_edge("rewrite", "retrieve")
workflow.add_edge("retrieve", "rerank")
workflow.add_edge("rerank", "build_context")
workflow.add_edge("build_context", "generate")
workflow.add_edge("generate", "validate")
workflow.add_edge("increment_retry", "retrieve")
workflow.add_edge("fallback", END)

workflow.add_conditional_edges(
    "validate",
    should_retry,
    {"end": END, "retry": "increment_retry", "fallback": "fallback"}
)

rag_graph = workflow.compile()
```

---

### Step 4.5 — Update Query Router to Use Graph

```python
# app/routers/query.py
from app.pipeline.graph import rag_graph
from app.cache.redis_cache import get_cached_response, set_cached_response

@router.post("/query")
async def query(request: QueryRequest, _=Depends(verify_internal_key)):
    # Check cache first
    cached = get_cached_response(request.query, request.docIds)
    if cached:
        return cached

    # Run LangGraph pipeline
    initial_state = {
        "original_query": request.query,
        "rewritten_query": "",
        "doc_ids": request.docIds,
        "session_id": request.sessionId,
        "chat_history": request.chatHistory or [],
        "retrieved_chunks": [],
        "reranked_chunks": [],
        "context": "",
        "answer": "",
        "citations": [],
        "is_valid": False,
        "retry_count": 0,
        "error": None,
    }

    result = await rag_graph.ainvoke(initial_state)

    response = {
        "answer": result["answer"],
        "citations": result["citations"],
        "rewrittenQuery": result["rewritten_query"],
    }

    # Cache successful response
    if result["is_valid"]:
        set_cached_response(request.query, request.docIds, response)

    return response
```

---

### ✅ Phase 4 Test Checklist

- [ ] Query "who wrote it?" with a paper → rewriter outputs "who wrote [Paper Title]?"
- [ ] Multi-doc query across 2 PDFs → citations from both docs in response
- [ ] Force hallucinated answer → validator returns INVALID → graph retries
- [ ] Second retry also fails → safe fallback message returned (not crash)
- [ ] Follow-up "what did the conclusion say?" → correctly uses chat history context
- [ ] Graph completes in < 30 seconds for fresh queries
- [ ] Cached query returns in < 100ms

---

---

## PHASE 5 — Redis CAG + Guardrails + Evaluation

> ⏱ Estimated time: 2 days  
> 🎯 Goal: Performance layer + reliability layer + measurable quality scores

### Step 5.1 — Redis Cache (CAG)

Create `app/cache/redis_cache.py`:

```python
import redis
import hashlib
import json
from app.config import settings

r = redis.from_url(settings.REDIS_URL, decode_responses=True)

def get_cache_key(query: str, doc_ids: list) -> str:
    payload = f"{query.strip().lower()}::{sorted(doc_ids)}"
    return "cag:" + hashlib.sha256(payload.encode()).hexdigest()

def get_cached_response(query: str, doc_ids: list):
    try:
        raw = r.get(get_cache_key(query, doc_ids))
        return json.loads(raw) if raw else None
    except Exception:
        return None   # Never break main flow on cache failure

def set_cached_response(query: str, doc_ids: list, response: dict, ttl: int = 3600):
    try:
        r.setex(get_cache_key(query, doc_ids), ttl, json.dumps(response))
    except Exception:
        pass   # Cache failure is non-critical

def cache_embedding(text: str, embedding: list, ttl: int = 86400):
    try:
        key = "emb:" + hashlib.sha256(text.encode()).hexdigest()
        r.setex(key, ttl, json.dumps(embedding))
    except Exception:
        pass

def get_cached_embedding(text: str):
    try:
        key = "emb:" + hashlib.sha256(text.encode()).hexdigest()
        raw = r.get(key)
        return json.loads(raw) if raw else None
    except Exception:
        return None
```

---

### Step 5.2 — Evaluation Framework

Create `app/routers/evaluate.py`:

```python
from fastapi import APIRouter, Depends
from app.middleware.auth import verify_internal_key
from app.pipeline.embedder import embed_texts
from app.pipeline.graph import rag_graph
import numpy as np
from pymongo import MongoClient
from app.config import settings
import uuid
from datetime import datetime

router = APIRouter()

def cosine_similarity(a, b):
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

@router.post("/evaluate")
async def run_evaluation(request: dict, _=Depends(verify_internal_key)):
    """
    request: { doc_ids: [...], test_queries: [{query, expected_keywords}] }
    """
    doc_ids = request["doc_ids"]
    test_queries = request["test_queries"]
    results = []

    for tq in test_queries:
        state = {"original_query": tq["query"], "doc_ids": doc_ids, "retry_count": 0, "chat_history": []}
        result = await rag_graph.ainvoke(state)

        # Faithfulness: check if expected keywords appear in answer
        keywords_found = sum(1 for kw in tq.get("expected_keywords", []) if kw.lower() in result["answer"].lower())
        faithfulness = keywords_found / max(len(tq.get("expected_keywords", [1])), 1)

        # Relevance: cosine sim of answer vs query
        embeddings = embed_texts([tq["query"], result["answer"]])
        relevance = cosine_similarity(embeddings[0], embeddings[1])

        results.append({
            "query": tq["query"],
            "faithfulness": faithfulness,
            "relevance": float(relevance),
            "has_citations": len(result["citations"]) > 0,
        })

    avg_faithfulness = np.mean([r["faithfulness"] for r in results])
    avg_relevance = np.mean([r["relevance"] for r in results])

    eval_run = {
        "runId": str(uuid.uuid4()),
        "timestamp": datetime.utcnow().isoformat(),
        "metrics": {
            "faithfulness": float(avg_faithfulness),
            "answerRelevance": float(avg_relevance),
        },
        "sampleCount": len(results),
        "details": results,
    }

    # Store in MongoDB
    client = MongoClient(settings.MONGODB_URI)
    client.documind.evaluation_runs.insert_one(eval_run)

    return eval_run
```

---

### ✅ Phase 5 Test Checklist

- [ ] Send same query twice → second response in < 50ms (from Redis)
- [ ] Check Redis CLI: `KEYS cag:*` shows cached keys
- [ ] Cache miss → full pipeline runs → cache stored
- [ ] Stop Redis → queries still work (graceful degradation, no crash)
- [ ] Run `/evaluate` with 5 test queries → get faithfulness + relevance scores
- [ ] Faithfulness score > 0.8 for well-indexed documents
- [ ] Validator: ask "What is 2+2 according to the document?" against a history PDF → INVALID (math not in doc)

---

---

## PHASE 6 — Observability, CI/CD & AWS Deployment

> ⏱ Estimated time: 3–5 days  
> 🎯 Goal: Production deployment with monitoring, automated testing, and CI/CD

### Step 6.1 — Docker Configuration

Create `docker-compose.yml` at project root:

```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:7
    ports: ["27017:27017"]
    volumes: [mongo_data:/data/db]

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
    command: redis-server --requirepass ${REDIS_PASSWORD:-changeme}

  ml-service:
    build:
      context: ./ml-service
      dockerfile: ../docker/ml-service.Dockerfile
    ports: ["8000:8000"]
    env_file: ./ml-service/.env
    volumes: ["./ml-service/indexes:/app/indexes"]
    depends_on: [redis, mongodb]

  backend:
    build:
      context: ./backend
      dockerfile: ../docker/backend.Dockerfile
    ports: ["4000:4000"]
    env_file: ./backend/.env
    depends_on: [mongodb, redis, ml-service]

  frontend:
    build:
      context: ./frontend
      dockerfile: ../docker/frontend.Dockerfile
    ports: ["3000:3000"]
    env_file: ./frontend/.env
    depends_on: [backend]

  prometheus:
    image: prom/prometheus:latest
    ports: ["9090:9090"]
    volumes: ["./infra/prometheus.yml:/etc/prometheus/prometheus.yml"]

  grafana:
    image: grafana/grafana:latest
    ports: ["3001:3000"]
    volumes: [grafana_data:/var/lib/grafana]
    depends_on: [prometheus]

volumes:
  mongo_data:
  grafana_data:
```

---

### Step 6.2 — Dockerfiles (Non-root users, multi-stage builds)

**`docker/backend.Dockerfile`:**
```dockerfile
FROM node:lts-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:lts-alpine AS runner
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
WORKDIR /app
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules
USER appuser
EXPOSE 4000
CMD ["node", "dist/server.js"]
```

**`docker/ml-service.Dockerfile`:**
```dockerfile
FROM python:3.11-slim AS runner
RUN useradd -m -u 1000 appuser
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY --chown=appuser:appuser . .
RUN mkdir -p indexes uploads && chown appuser:appuser indexes uploads
USER appuser
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "2"]
```

**`docker/frontend.Dockerfile`:**
```dockerfile
FROM node:lts-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:lts-alpine AS runner
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
WORKDIR /app
COPY --from=builder --chown=appuser:appgroup /app/.next ./.next
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:appgroup /app/package.json ./package.json
USER appuser
EXPOSE 3000
CMD ["node_modules/.bin/next", "start"]
```

---

### Step 6.3 — GitHub Actions CI/CD

Create `.github/workflows/ci.yml`:

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Secret scanning (gitleaks)
        uses: gitleaks/gitleaks-action@v2
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Backend npm audit
        working-directory: backend
        run: |
          npm ci
          npm audit --audit-level=high

      - name: Frontend npm audit
        working-directory: frontend
        run: |
          npm ci
          npm audit --audit-level=high

  test:
    runs-on: ubuntu-latest
    needs: security
    services:
      mongodb:
        image: mongo:7
        ports: ["27017:27017"]
      redis:
        image: redis:7-alpine
        ports: ["6379:6379"]

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4

      - name: Backend typecheck
        working-directory: backend
        run: |
          npm ci
          npx tsc --noEmit

      - name: Backend tests
        working-directory: backend
        run: npm test
        env:
          NODE_ENV: test
          MONGODB_URI: mongodb://localhost:27017/documind_test
          JWT_ACCESS_SECRET: ${{ secrets.TEST_JWT_ACCESS_SECRET }}
          JWT_REFRESH_SECRET: ${{ secrets.TEST_JWT_REFRESH_SECRET }}

      - name: ML service tests
        working-directory: ml-service
        run: |
          pip install -r requirements.txt
          pytest tests/ -v --tb=short

  deploy:
    runs-on: ubuntu-latest
    needs: test
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ap-south-1

      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build and push backend
        run: |
          docker build -f docker/backend.Dockerfile -t ${{ steps.login-ecr.outputs.registry }}/documind-backend:${{ github.sha }} ./backend
          docker push ${{ steps.login-ecr.outputs.registry }}/documind-backend:${{ github.sha }}

      - name: Build and push ML service
        run: |
          docker build -f docker/ml-service.Dockerfile -t ${{ steps.login-ecr.outputs.registry }}/documind-ml:${{ github.sha }} ./ml-service
          docker push ${{ steps.login-ecr.outputs.registry }}/documind-ml:${{ github.sha }}

      - name: Deploy to ECS (rolling update)
        run: |
          aws ecs update-service --cluster documind-prod --service backend --force-new-deployment
          aws ecs update-service --cluster documind-prod --service ml-service --force-new-deployment
          aws ecs update-service --cluster documind-prod --service frontend --force-new-deployment
```

---

### Step 6.4 — Prometheus Configuration

Create `infra/prometheus.yml`:

```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'ml-service'
    static_configs:
      - targets: ['ml-service:8000']
    metrics_path: '/metrics'
    bearer_token: 'your_internal_metrics_token'  # protect metrics endpoint

  - job_name: 'backend'
    static_configs:
      - targets: ['backend:4000']
    metrics_path: '/metrics'
```

---

### Step 6.5 — AWS Setup Checklist

Complete these in order in AWS Console:

1. **Create ECR repositories:** `documind-backend`, `documind-ml`, `documind-frontend`
2. **Create ECS Cluster:** `documind-prod` (Fargate mode)
3. **Create task definitions** for each service with:
   - Non-root user execution
   - Secrets from AWS Secrets Manager (not plaintext env vars)
   - CloudWatch log groups for each service
4. **Create S3 bucket:** `documind-uploads-prod`
   - Block all public access: ✅
   - Server-side encryption: SSE-S3 ✅
   - Access logging: ✅
5. **Create ElastiCache Redis cluster** (VPC-only, AUTH token enabled)
6. **Configure MongoDB Atlas:**
   - IP allowlist: ECS subnet IPs only (not `0.0.0.0/0`)
   - Create restricted DB user (read/write on `documind` DB only)
7. **Create ALB** with:
   - HTTP → HTTPS redirect rule
   - HTTPS listener on port 443
   - WAF association
8. **Create Route 53** A record pointing to ALB
9. **Request ACM certificate** for your domain (auto-validated via DNS)
10. **Store all secrets in AWS Secrets Manager** — never in ECS task definition as plaintext

---

### ✅ Phase 6 Final Test Checklist

- [ ] `docker-compose up` → all 6 services start, no errors
- [ ] App accessible at `http://localhost:3000`
- [ ] Backend reachable at `http://localhost:4000/health`
- [ ] ML service reachable at `http://localhost:8000/health`
- [ ] Prometheus at `http://localhost:9090` shows all targets UP
- [ ] Grafana at `http://localhost:3001` shows query latency dashboard
- [ ] Push to `main` → GitHub Actions pipeline runs all steps → green
- [ ] Pipeline fails if `npm audit` finds high/critical CVE
- [ ] App live on HTTPS with valid SSL certificate (AWS)
- [ ] All containers run as non-root user: `docker exec -it <container> whoami` → not root
- [ ] S3 bucket: attempt public access → blocked
- [ ] MongoDB Atlas: attempt connection from non-whitelisted IP → rejected
- [ ] End-to-end: register → upload PDF → ask question → see cited answer on production URL

---

---

## MASTER TEST REFERENCE

Run this full suite before calling any phase "done."

### Auth Tests
| Test | Expected |
|---|---|
| Register with valid data | 201, user in MongoDB |
| Register duplicate email | 409 (generic message) |
| Login valid | 200, accessToken + HttpOnly cookie |
| Login wrong password × 5 | 403 ACCOUNT_LOCKED |
| Refresh with valid cookie | 200, new token |
| Refresh with old token (after rotation) | 401, all sessions revoked |
| Logout | 200, cookie cleared, DB hash deleted |
| Access protected route after logout | 401 |

### Security Tests
| Test | Expected |
|---|---|
| NoSQL injection in login body | Sanitized, no data leak |
| Upload `.exe` file | 400 INVALID_FILE_TYPE |
| Upload 100MB file | 400 or rejected by multer |
| Path traversal in ML service | ValueError, 500 |
| Direct ML service call without API key | 403 |
| Access another user's document by ID | 404 NOT_FOUND |
| 11 auth requests in 1 minute | 429 RATE_LIMIT_EXCEEDED |
| 21 chat queries in 1 minute | 429 RATE_LIMIT_EXCEEDED |

### RAG Pipeline Tests
| Test | Expected |
|---|---|
| Upload PDF → ingest | Chunks in MongoDB, FAISS index on disk |
| Query about document content | Answer with page citations |
| Query with no answer in document | Graceful "could not find" message |
| Repeat same query | Second response < 100ms (Redis) |
| Multi-doc query (2 PDFs selected) | Citations from both documents |
| Query with pronoun "it" | Rewriter resolves to proper noun |
| Force validator failure | Graph retries once, then falls back |

---

## INTERVIEW TALKING POINTS

When asked "tell me about DocuMind Pro" in an interview:

**Architecture:**
> "It's a microservices system: a Next.js frontend, an Express API gateway, and a FastAPI ML service. The gateway handles auth, rate limiting, and routes to the ML service via internal API key authentication. The ML service runs a LangGraph agentic pipeline."

**AI Pipeline:**
> "The RAG pipeline is orchestrated as a LangGraph stateful graph with 6 nodes: Query Rewriter, MMR Retriever, Cross-Encoder Re-ranker, Context Builder, LLM Generator, and a Validator that detects hallucinations and triggers a retry if the answer isn't grounded in the retrieved context."

**Security:**
> "I implemented defense in depth: JWT with 15-minute access tokens and 7-day refresh tokens stored as bcrypt hashes in MongoDB with rotation and breach detection. Rate limiting per route, NoSQL injection prevention with express-mongo-sanitize, ownership checks on every controller endpoint, AES-256-GCM for sensitive stored data, and HttpOnly cookies for the refresh token so JavaScript can't read it."

**Performance:**
> "I built a three-layer CAG system on Redis: caching final responses for 1 hour, embeddings for 24 hours, and chunk retrieval results for 30 minutes. Cached queries return in under 50ms vs 5-10 seconds for fresh queries."

**DevOps:**
> "Containerized with Docker, deployed on AWS ECS/Fargate with an ALB, auto-scaling, and WAF. CI/CD with GitHub Actions runs secret scanning with gitleaks, npm audit for CVEs, TypeScript type checking, pytest and jest, and only deploys to ECS on a green pipeline from main."

---

*DocuMind Pro Build Plan v1.0 — Follow phases in order. Test every checklist before proceeding.*
