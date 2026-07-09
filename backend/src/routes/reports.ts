import { Router, Response } from 'express';
import { protect, AuthRequest } from '../middleware/auth';
import Report from '../models/Report';
import { isDbConnected } from '../config/db';
import { mockReports } from '../utils/mockStore';

const router = Router();

// @route   GET /api/reports
router.get('/', protect, async (req: AuthRequest, res: Response) => {
  try {
    let reports: any[] = [];
    if (isDbConnected) {
      reports = await Report.find().sort({ createdAt: -1 });
    }
    if (reports.length === 0) {
      reports = mockReports;
    }
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   POST /api/reports/generate
router.post('/generate', protect, async (req: AuthRequest, res: Response) => {
  const { type, format } = req.body;
  try {
    let report: any;
    if (isDbConnected) {
      report = await Report.create({
        title: `${type} (${format})`,
        status: 'Compiled',
        date: 'Just now',
        author: req.user?.name || 'Sarah Jenkins',
        size: '1.2 MB',
      });
    } else {
      report = {
        _id: 'rep_' + Math.random().toString(36).substr(2, 9),
        title: `${type} (${format})`,
        status: 'Compiled',
        date: 'Just now',
        author: req.user?.name || 'Sarah Jenkins',
        size: '1.2 MB',
      };
      mockReports.unshift(report);
    }
    res.status(201).json(report);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
});

// @route   POST /api/reports/schedule
router.post('/schedule', protect, (req: AuthRequest, res: Response) => {
  const { reportType, frequency, destination } = req.body;
  res.status(201).json({
    id: Date.now().toString(),
    reportType,
    frequency,
    destination,
    message: 'Report delivery trigger registered',
  });
});

export default router;
