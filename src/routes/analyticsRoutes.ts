import { Router } from 'express';
import { analyticsController } from '../shared/container.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';

const router = Router();

router.use(authMiddleware);
router.get('/', analyticsController.get);

export default router;
