import { Request, Response, NextFunction } from 'express';
import { verifyAccess } from '../utils/jwt';
import { errorResponse } from '../utils/response';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json(errorResponse('UNAUTHORIZED', 'No token provided'));
  }
  try {
    const payload = verifyAccess(header.split(' ')[1]!);
    req.user = { _id: payload.sub as string };
    next();
  } catch (err: any) {
    const code = err.name === 'TokenExpiredError' ? 'TOKEN_EXPIRED' : 'TOKEN_INVALID';
    return res.status(401).json(errorResponse(code, 'Invalid or expired token'));
  }
};
