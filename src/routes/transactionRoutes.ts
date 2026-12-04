import { Router } from 'express';
import { TransactionController } from '../controllers/transactionController.ts';
import { authMiddleware } from '../middleware/authMiddleware.ts';

const router = Router();
const controller = new TransactionController();

router.use(authMiddleware);

router.get('/transactions', controller.list);
router.get('/summary', controller.summary);
router.get('/analytics', controller.analytics);
router.post('/transactions', controller.create);
router.delete('/transactions/:id', controller.remove);

export default router;
