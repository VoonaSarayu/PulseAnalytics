import { Router, Response } from 'express';
import { protect, AuthRequest } from '../middleware/auth';
import Notification from '../models/Notification';
import { isDbConnected } from '../config/db';
import { mockNotifications } from '../utils/mockStore';

const router = Router();

// @route   GET /api/notifications
router.get('/', protect, async (req: AuthRequest, res: Response) => {
  try {
    let notifications: any[] = [];
    if (isDbConnected) {
      notifications = await Notification.find().sort({ createdAt: -1 });
    }
    if (notifications.length === 0) {
      notifications = mockNotifications;
    }
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   PATCH /api/notifications/:id/read
router.patch('/:id/read', protect, async (req: AuthRequest, res: Response) => {
  try {
    if (isDbConnected) {
      const notification = await Notification.findByIdAndUpdate(
        req.params.id,
        { read: true },
        { new: true }
      );
      if (!notification) {
        return res.status(404).json({ message: 'Notification not found' });
      }
      res.json(notification);
    } else {
      const notification = mockNotifications.find((n) => n._id === req.params.id);
      if (!notification) {
        return res.status(404).json({ message: 'Notification not found' });
      }
      notification.read = true;
      res.json(notification);
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   DELETE /api/notifications/:id
router.delete('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    if (isDbConnected) {
      const notification = await Notification.findByIdAndDelete(req.params.id);
      if (!notification) {
        return res.status(404).json({ message: 'Notification not found' });
      }
    } else {
      const idx = mockNotifications.findIndex((n) => n._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ message: 'Notification not found' });
      }
      mockNotifications.splice(idx, 1);
    }
    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;
