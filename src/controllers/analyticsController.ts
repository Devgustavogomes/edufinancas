import type { Response } from 'express';
import { AnalyticsService } from '../services/analyticsService.ts';
import type { AuthenticatedRequest } from '../shared/middleware/authMiddleware.ts';

export class AnalyticsController {
  private readonly service: AnalyticsService;

  constructor() {
    this.service = new AnalyticsService();
  }

  public get = (req: AuthenticatedRequest, res: Response): void => {
    res.status(200).json(this.service.getAnalytics(req.user!.id));
  };
}
