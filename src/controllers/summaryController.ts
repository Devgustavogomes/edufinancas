import type { Response } from 'express';
import { SummaryService } from '../services/summaryService.ts';
import type { AuthenticatedRequest } from '../shared/middleware/authMiddleware.ts';

export class SummaryController {
  private readonly service: SummaryService;

  constructor() {
    this.service = new SummaryService();
  }

  public get = (req: AuthenticatedRequest, res: Response): void => {
    res.status(200).json(this.service.getSummary(req.user!.id));
  };
}
