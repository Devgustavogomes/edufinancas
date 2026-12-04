import type { Request, Response } from 'express';
import type { AuthService } from '../services/authService.ts';
import type { AuthenticatedRequest } from '../shared/middleware/authMiddleware.ts';

export class AuthController {
  private readonly service: AuthService;

  constructor(service: AuthService) {
    this.service = service;
  }

  public register = (req: Request, res: Response): void => {
    try {
      const { name, email, password } = req.body as {
        name: string;
        email: string;
        password: string;
      };
      const result = this.service.register(name, email, password);
      res.status(201).json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao cadastrar usuario.';
      res.status(400).json({ error: message });
    }
  };

  public login = (req: Request, res: Response): void => {
    try {
      const { email, password } = req.body as { email: string; password: string };
      const result = this.service.login(email, password);
      res.status(200).json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Falha no login.';
      res.status(401).json({ error: message });
    }
  };

  public me = (req: AuthenticatedRequest, res: Response): void => {
    res.status(200).json({ user: req.user });
  };
}
