import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { errorResponse } from '../utils/response';
import * as Sentry from '@sentry/node';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'An unexpected error occurred';

  logger.error('Error handled:', {
    status,
    code,
    message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  /*
  if (status === 500) {
    Sentry.captureException(err);
  }
  */

  res.status(status).json(errorResponse(code, message));
};
