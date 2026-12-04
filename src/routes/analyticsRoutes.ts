import { Router } from 'express';
import { AnalyticsController } from '../controllers/analyticsController.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';

const router = Router();
const controller = new AnalyticsController();

router.use(authMiddleware);
router.get('/', controller.get);

export default router;
