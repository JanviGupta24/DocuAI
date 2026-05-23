import { Router } from 'express';
import { chatController } from './chat.controller';
import { requireAuth } from '../../middleware/requireAuth';
import { validate } from '../../middleware/validate';
import { z } from 'zod';

const router = Router();

router.use(requireAuth);

const createSchema = z.object({
  docIds: z.array(z.string()),
  title: z.string().optional(),
});

const querySchema = z.object({
  sessionId: z.string(),
  query: z.string(),
});

router.post('/', validate(createSchema), chatController.create);
router.post('/query', validate(querySchema), chatController.query);
router.get('/', chatController.list);
router.get('/:id', chatController.getOne);

export default router;
