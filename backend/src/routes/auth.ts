import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import { protect, AuthRequest } from '../middleware/auth';
import { isDbConnected } from '../config/db';
import { mockUsers } from '../utils/mockStore';

const router = Router();

const generateToken = (id: string): string => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'pulse_super_secret_jwt_key_2026_demo', {
    expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any,
  });
};

// @route   POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  try {
    let user: any;
    
    if (isDbConnected) {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
      }
      user = await User.create({ name, email, password });
    } else {
      const userExists = mockUsers.find((u) => u.email === email);
      if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
      }
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);
      user = {
        _id: 'user_' + Math.random().toString(36).substr(2, 9),
        name,
        email,
        passwordHash,
        role: 'Owner',
        company: 'Acme Inc.',
        activeWorkspaceAge: 1,
      };
      mockUsers.push(user);
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      company: user.company,
      role: user.role,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    let user: any;

    if (isDbConnected) {
      user = await User.findOne({ email });
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
    } else {
      const u = mockUsers.find((u) => u.email === email);
      if (!u || !(await bcrypt.compare(password, u.passwordHash))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      user = u;
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      company: user.company,
      role: user.role,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// @route   POST /api/auth/logout
router.post('/logout', (req: Request, res: Response) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

// @route   GET /api/auth/me
router.get('/me', protect, (req: AuthRequest, res: Response) => {
  if (req.user) {
    res.json({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      company: req.user.company,
      role: req.user.role,
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

export default router;
