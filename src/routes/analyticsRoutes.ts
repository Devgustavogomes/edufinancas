import { Router } from 'express';
import { AnalyticsController } from '../controllers/analyticsController.ts';
import { TransactionRepository } from '../repositories/transactionRepository.ts';
import { AnalyticsService } from '../services/analyticsService.ts';
import { SummaryService } from '../services/summaryService.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';

const router = Router();

const transactionRepository = new TransactionRepository();
const summaryService = new SummaryService(transactionRepository);
const analyticsService = new AnalyticsService(transactionRepository, summaryService);
const analyticsController = new AnalyticsController(analyticsService);

router.use(authMiddleware);
router.get('/', analyticsController.get);

export default router;
