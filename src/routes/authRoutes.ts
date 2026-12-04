import { Router } from 'express';
import { AuthController } from '../controllers/authController.ts';
import { authMiddleware } from '../shared/middleware/authMiddleware.ts';
import { validateBody } from '../shared/middleware/validateMiddleware.ts';
import { loginSchema, registerSchema } from '../shared/schemas/authSchema.ts';

const router = Router();
const controller = new AuthController();

router.post('/register', validateBody(registerSchema), controller.register);
router.post('/login', validateBody(loginSchema), controller.login);
router.get('/me', authMiddleware, controller.me);

export default router;
