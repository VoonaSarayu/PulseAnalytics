import { Router, Response } from 'express';
import { protect, AuthRequest } from '../middleware/auth';
import AnalyticsTrend from '../models/AnalyticsTrend';
import { isDbConnected } from '../config/db';
import { mockAnalyticsTrends } from '../utils/mockStore';

const router = Router();

// @route   GET /api/analytics/trends
router.get('/trends', protect, async (req: AuthRequest, res: Response) => {
  try {
    let trends: any[] = [];
    if (isDbConnected) {
      trends = await AnalyticsTrend.find();
    }
    if (trends.length === 0) {
      trends = mockAnalyticsTrends;
    }
    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   GET /api/analytics/regions
router.get('/regions', protect, (req: AuthRequest, res: Response) => {
  const regions = [
    { region: 'North America', share: 45, revenue: '$111,800' },
    { region: 'European Union', share: 30, revenue: '$74,530' },
    { region: 'Asia Pacific', share: 15, revenue: '$37,265' },
    { region: 'Latin America', share: 10, revenue: '$24,855' },
  ];
  res.json(regions);
});

export default router;
