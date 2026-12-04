import { Router } from 'express';
import { TransactionController } from '../controllers/transactionController.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';
import { validateBody } from '../shared/middleware/validateMiddleware.ts';
import { createTransactionSchema } from '../shared/schemas/transactionSchema.ts';

const router = Router();
const controller = new TransactionController();

router.use(authMiddleware);
router.get('/', controller.list);
router.post('/', validateBody(createTransactionSchema), controller.create);
router.delete('/:id', controller.remove);

export default router;
