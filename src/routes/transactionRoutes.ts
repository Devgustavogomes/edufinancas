import { Router } from 'express';
import { transactionController } from '../shared/container.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';
import { validateBody } from '../shared/middleware/validateMiddleware.ts';
import {
  createTransactionSchema,
  updateTransactionSchema
} from '../shared/schemas/transactionSchema.ts';

const router = Router();

router.use(authMiddleware);
router.get('/', transactionController.list);
router.post('/', validateBody(createTransactionSchema), transactionController.create);
router.put('/:id', validateBody(updateTransactionSchema), transactionController.update);
router.patch('/:id', validateBody(updateTransactionSchema), transactionController.update);
router.delete('/:id', transactionController.remove);

export default router;
