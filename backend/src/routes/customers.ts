import { Router, Response } from 'express';
import { protect, AuthRequest } from '../middleware/auth';
import Customer from '../models/Customer';
import { isDbConnected } from '../config/db';
import { mockCustomers } from '../utils/mockStore';

const router = Router();

// @route   GET /api/customers
router.get('/', protect, async (req: AuthRequest, res: Response) => {
  try {
    let customers: any[] = [];
    if (isDbConnected) {
      customers = await Customer.find().sort({ createdAt: -1 });
    } else {
      customers = mockCustomers;
    }
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   POST /api/customers
router.post('/', protect, async (req: AuthRequest, res: Response) => {
  const { name, company, email, plan, revenue, status, industry } = req.body;
  try {
    let customer: any;
    if (isDbConnected) {
      customer = await Customer.create({
        name,
        company,
        email,
        plan,
        revenue,
        status,
        industry,
      });
    } else {
      customer = {
        _id: 'cust_' + Math.random().toString(36).substr(2, 9),
        name,
        company,
        email,
        plan,
        revenue: Number(revenue) || 0,
        status: status || 'Active',
        industry: industry || 'Technology',
        lastActive: 'Just now',
        aiScore: 90,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      };
      mockCustomers.unshift(customer);
    }
    res.status(201).json(customer);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
});

// @route   DELETE /api/customers/:id
router.delete('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    if (isDbConnected) {
      const customer = await Customer.findByIdAndDelete(req.params.id);
      if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
      }
    } else {
      const idx = mockCustomers.findIndex((c) => c._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ message: 'Customer not found' });
      }
      mockCustomers.splice(idx, 1);
    }
    res.json({ message: 'Customer removed successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;
