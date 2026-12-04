import { Router } from 'express';
import { AuthController } from '../controllers/authController.ts';
import { UserRepository } from '../repositories/userRepository.ts';
import { AuthService } from '../services/authService.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';
import { validateBody } from '../shared/middleware/validateMiddleware.ts';
import { loginSchema, registerSchema } from '../shared/schemas/authSchema.ts';

const router = Router();

const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

router.post('/register', validateBody(registerSchema), authController.register);
router.post('/login', validateBody(loginSchema), authController.login);
router.get('/me', authMiddleware, authController.me);

export default router;
