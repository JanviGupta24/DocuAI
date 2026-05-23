import { Router } from 'express';
import { documentController } from './document.controller';
import { requireAuth } from '../../middleware/requireAuth';
import { uploadMiddleware } from '../../middleware/upload.middleware';

const router = Router();

router.use(requireAuth);

router.post('/upload', uploadMiddleware.array('files', 5), documentController.upload);
router.get('/', documentController.list);
router.get('/:id', documentController.getOne);
router.delete('/:id', documentController.remove);

export default router;
