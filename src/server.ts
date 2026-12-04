import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { signToken } from './auth/jwt.ts';
import { authMiddleware } from './middleware/authMiddleware.ts';
import type { AuthenticatedRequest } from './middleware/authMiddleware.ts';
import {
  addTransaction,
  authenticateUser,
  getSummary,
  listTransactions,
  registerUser,
  removeTransaction
} from './storage/transactionStore.ts';
import type { CreateTransactionInput } from './types/transaction.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../frontend/dist');
const PORT = Number(process.env.PORT) || 3010;

const app = express();

app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());

app.post('/api/auth/register', (req, res: Response) => {
  try {
    const { name, email, password } = req.body as { name: string; email: string; password: string };
    const user = registerUser(name, email, password);
    const token = signToken(user);
    res.status(201).json({ token, user });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erro ao cadastrar usuario.';
    res.status(400).json({ error: message });
  }
});

app.post('/api/auth/login', (req, res: Response) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const user = authenticateUser(email, password);
    const token = signToken(user);
    res.status(200).json({ token, user });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Falha no login.';
    res.status(401).json({ error: message });
  }
});

app.get('/api/auth/me', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  res.status(200).json({ user: req.user });
});

app.get('/api/transactions', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  res.status(200).json(listTransactions(req.user!.id, category));
});

app.get('/api/summary', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  res.status(200).json(getSummary(req.user!.id));
});

app.post('/api/transactions', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const created = addTransaction(req.user!.id, req.body as CreateTransactionInput);
    res.status(201).json(created);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erro ao registrar lancamento.';
    res.status(400).json({ error: message });
  }
});

app.delete('/api/transactions/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  const removed = removeTransaction(req.user!.id, String(req.params.id));
  if (!removed) {
    res.status(404).json({ error: 'Lancamento nao encontrado.' });
    return;
  }
  res.status(200).json({ message: 'Lancamento removido.' });
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
}

app.listen(PORT, () => {
  console.log(`EduFinancas rodando em http://localhost:${PORT}`);
});
