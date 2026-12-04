import { Router } from 'express';
import { TransactionController } from '../controllers/transactionController.ts';
import { TransactionRepository } from '../repositories/transactionRepository.ts';
import { TransactionService } from '../services/transactionService.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';
import { validateBody } from '../shared/middleware/validateMiddleware.ts';
import {
  createTransactionSchema,
  updateTransactionSchema
} from '../shared/schemas/transactionSchema.ts';

const router = Router();

const transactionRepository = new TransactionRepository();
const transactionService = new TransactionService(transactionRepository);
const transactionController = new TransactionController(transactionService);

router.use(authMiddleware);
router.get('/', transactionController.list);
router.post('/', validateBody(createTransactionSchema), transactionController.create);
router.put('/:id', validateBody(updateTransactionSchema), transactionController.update);
router.patch('/:id', validateBody(updateTransactionSchema), transactionController.update);
router.delete('/:id', transactionController.remove);

export default router;
