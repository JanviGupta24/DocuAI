import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes';
import userRoutes from '../modules/users/user.routes';
import documentRoutes from '../modules/documents/document.routes';
import chatRoutes from '../modules/chat/chat.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/documents', documentRoutes);
router.use('/chat', chatRoutes);

export default router;
