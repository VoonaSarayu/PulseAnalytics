import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import connectDB from './config/db';

// Import Routes
import authRoutes from './routes/auth';
import dashboardRoutes from './routes/dashboard';
import customersRoutes from './routes/customers';
import analyticsRoutes from './routes/analytics';
import reportsRoutes from './routes/reports';
import copilotRoutes from './routes/copilot';
import notificationsRoutes from './routes/notifications';
import settingsRoutes from './routes/settings';

dotenv.config();

// Connect MongoDB database
connectDB();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per windowMs
  message: 'Too many requests from this IP, please try again after 15 minutes',
});
app.use('/api', limiter);

// Register API Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/copilot', copilotRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/settings', settingsRoutes);

// Root route checker
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'PulseAnalytics AI Executive API Server is online.' });
});

// Port configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server executing successfully on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});
