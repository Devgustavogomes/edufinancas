import type { Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/authMiddleware.ts';
import { TransactionService } from '../services/transactionService.ts';
import type { CreateTransactionInput } from '../types/transaction.ts';

export class TransactionController {
  private readonly service: TransactionService;

  constructor() {
    this.service = new TransactionService();
  }

  public list = (req: AuthenticatedRequest, res: Response): void => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    res.status(200).json(this.service.list(req.user!.id, category));
  };

  public summary = (req: AuthenticatedRequest, res: Response): void => {
    res.status(200).json(this.service.getSummary(req.user!.id));
  };

  public analytics = (req: AuthenticatedRequest, res: Response): void => {
    res.status(200).json(this.service.getAnalytics(req.user!.id));
  };

  public create = (req: AuthenticatedRequest, res: Response): void => {
    try {
      const created = this.service.create(req.user!.id, req.body as CreateTransactionInput);
      res.status(201).json(created);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao registrar lancamento.';
      res.status(400).json({ error: message });
    }
  };

  public remove = (req: AuthenticatedRequest, res: Response): void => {
    const removed = this.service.remove(req.user!.id, String(req.params.id));
    if (!removed) {
      res.status(404).json({ error: 'Lancamento nao encontrado.' });
      return;
    }
    res.status(200).json({ message: 'Lancamento removido.' });
  };
}
