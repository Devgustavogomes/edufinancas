import type { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../auth/jwt.ts';
import type { AuthPayload } from '../types/transaction.ts';

export interface AuthenticatedRequest extends Request {
  user?: AuthPayload;
}

export function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Token nao informado.' });
    return;
  }

  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Token invalido ou expirado.' });
    return;
  }

  req.user = payload;
  next();
}
