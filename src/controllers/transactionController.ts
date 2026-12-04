import type { Response } from 'express';
import type { TransactionService } from '../services/transactionService.ts';
import type { AuthenticatedRequest } from '../shared/middleware/authMiddleware.ts';
import type {
  CreateTransactionInput,
  UpdateTransactionInput
} from '../shared/types/transaction.ts';

export class TransactionController {
  private readonly service: TransactionService;

  constructor(service: TransactionService) {
    this.service = service;
  }

  public list = (req: AuthenticatedRequest, res: Response): void => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    res.status(200).json(this.service.list(req.user!.id, category));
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

  public update = (req: AuthenticatedRequest, res: Response): void => {
    const updated = this.service.update(
      req.user!.id,
      String(req.params.id),
      req.body as UpdateTransactionInput
    );
    if (!updated) {
      res.status(404).json({ error: 'Lancamento nao encontrado.' });
      return;
    }
    res.status(200).json(updated);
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
