import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import routes from './routes/index';

const app = express();

// 1. Workaround for Express 5 read-only req.query
app.use((req, res, next) => {
  Object.defineProperty(req, 'query', {
    value: { ...req.query },
    writable: true,
    configurable: true,
    enumerable: true,
  });
  next();
});

// 2. Security headers
app.use(helmet());

// 3. CORS — explicit origins only, never '*' with credentials
app.use(cors({
  origin: env.CORS_ORIGINS.split(',').map((o: string) => o.trim()),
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
  const mongoose = (await import('mongoose')).default;
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'unavailable' });
});

// 8. Rate limiters
const globalLimiter = rateLimit({ windowMs: 60_000, max: 100, standardHeaders: true, legacyHeaders: false });
app.use('/api', globalLimiter);

// 9. Routes
app.use('/api/v1', routes);

// 11. Central error handler — always last
app.use(errorHandler);

export { app };
