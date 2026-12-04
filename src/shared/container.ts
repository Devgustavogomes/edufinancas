import { AnalyticsController } from '../controllers/analyticsController.ts';
import { AuthController } from '../controllers/authController.ts';
import { SummaryController } from '../controllers/summaryController.ts';
import { TransactionController } from '../controllers/transactionController.ts';
import { TransactionRepository } from '../repositories/transactionRepository.ts';
import { UserRepository } from '../repositories/userRepository.ts';
import { AnalyticsService } from '../services/analyticsService.ts';
import { AuthService } from '../services/authService.ts';
import { SummaryService } from '../services/summaryService.ts';
import { TransactionService } from '../services/transactionService.ts';

const userRepository = new UserRepository();
const transactionRepository = new TransactionRepository();

const authService = new AuthService(userRepository);
const transactionService = new TransactionService(transactionRepository);
const summaryService = new SummaryService(transactionRepository);
const analyticsService = new AnalyticsService(transactionRepository, summaryService);

export const authController = new AuthController(authService);
export const transactionController = new TransactionController(transactionService);
export const summaryController = new SummaryController(summaryService);
export const analyticsController = new AnalyticsController(analyticsService);
