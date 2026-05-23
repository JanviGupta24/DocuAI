import { Request, Response, NextFunction } from 'express';
import { User } from './user.model';
import { successResponse } from '../../utils/response';

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.user?._id);
    if (!user) throw Object.assign(new Error('User not found'), { status: 404 });
    res.status(200).json(successResponse(user));
  } catch (err) {
    next(err);
  }
};
