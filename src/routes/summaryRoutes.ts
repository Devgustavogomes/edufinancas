import { Router } from 'express';
import { summaryController } from '../shared/container.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';

const router = Router();

router.use(authMiddleware);
router.get('/', summaryController.get);

export default router;
