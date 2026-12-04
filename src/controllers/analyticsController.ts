import type { Response } from 'express';
import type { AnalyticsService } from '../services/analyticsService.ts';
import type { AuthenticatedRequest } from '../shared/middleware/authMiddleware.ts';

export class AnalyticsController {
  private readonly service: AnalyticsService;

  constructor(service: AnalyticsService) {
    this.service = service;
  }

  public get = (req: AuthenticatedRequest, res: Response): void => {
    res.status(200).json(this.service.getAnalytics(req.user!.id));
  };
}
