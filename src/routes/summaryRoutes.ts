import { Router } from 'express';
import { SummaryController } from '../controllers/summaryController.ts';
import { TransactionRepository } from '../repositories/transactionRepository.ts';
import { SummaryService } from '../services/summaryService.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';

const router = Router();

const transactionRepository = new TransactionRepository();
const summaryService = new SummaryService(transactionRepository);
const summaryController = new SummaryController(summaryService);

router.use(authMiddleware);
router.get('/', summaryController.get);

export default router;
