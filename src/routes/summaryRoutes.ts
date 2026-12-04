import { Router } from 'express';
import { SummaryController } from '../controllers/summaryController.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';

const router = Router();
const controller = new SummaryController();

router.use(authMiddleware);
router.get('/', controller.get);

export default router;
