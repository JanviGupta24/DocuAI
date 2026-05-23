import { Request, Response, NextFunction } from 'express';
import * as authService from './auth.service';
import { successResponse } from '../../utils/response';
import { env } from '../../config/env';

const REFRESH_COOKIE_NAME = 'refreshToken';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;
    const user = await authService.registerUser(email, password, name);
    res.status(201).json(successResponse(user));
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const { user, accessToken, refreshToken } = await authService.loginUser(email, password);

    res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/api/v1/auth/refresh',
    });

    res.status(200).json(successResponse({ user, accessToken }));
  } catch (err) {
    next(err);
  }
};

export const refresh = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const oldToken = req.cookies[REFRESH_COOKIE_NAME];
    if (!oldToken) throw Object.assign(new Error('No refresh token'), { status: 401 });

    const { accessToken, refreshToken } = await authService.rotateRefreshToken(oldToken);

    res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/api/v1/auth/refresh',
    });

    res.status(200).json(successResponse({ accessToken }));
  } catch (err) {
    next(err);
  }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user?._id) throw new Error('User not found');
    await authService.logoutUser(req.user._id);
    res.clearCookie(REFRESH_COOKIE_NAME, { path: '/api/v1/auth/refresh' });
    res.status(200).json(successResponse(null));
  } catch (err) {
    next(err);
  }
};
