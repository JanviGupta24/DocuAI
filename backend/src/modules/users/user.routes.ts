import { Router } from 'express';
import * as userController from './user.controller';
import { requireAuth } from '../../middleware/requireAuth';

const router = Router();

router.get('/me', requireAuth, userController.getMe);

export default router;
