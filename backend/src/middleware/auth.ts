import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { isDbConnected } from '../config/db';
import { mockUsers } from '../utils/mockStore';

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;

  // Retrieve token from request header or cookies
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(419).json({ message: 'Session expired or not authorized' });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'pulse_super_secret_jwt_key_2026_demo');
    
    if (isDbConnected) {
      req.user = await User.findById(decoded.id).select('-password');
    } else {
      const u = mockUsers.find((user) => user._id === decoded.id);
      if (u) {
        req.user = {
          _id: u._id,
          name: u.name,
          email: u.email,
          role: u.role,
          company: u.company,
        };
      }
    }

    if (!req.user) {
      return res.status(419).json({ message: 'Session user invalid' });
    }
    next();
  } catch (error) {
    return res.status(419).json({ message: 'Authentication verification failure' });
  }
};

// Role authorization checker
export const authorizeRoles = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `Access denied. Role validation failed.` });
    }
    next();
  };
};
