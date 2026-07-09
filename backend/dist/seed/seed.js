"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = __importDefault(require("../models/User"));
const Customer_1 = __importDefault(require("../models/Customer"));
const Report_1 = __importDefault(require("../models/Report"));
const Notification_1 = __importDefault(require("../models/Notification"));
const AnalyticsTrend_1 = __importDefault(require("../models/AnalyticsTrend"));
const DashboardMetric_1 = __importDefault(require("../models/DashboardMetric"));
dotenv_1.default.config();
const connString = process.env.MONGODB_URI || 'mongodb://localhost:27017/pulseanalytics';
const seedData = async () => {
    try {
        await mongoose_1.default.connect(connString);
        console.log('MongoDB connected for seeding...');
        // Clear existing data
        await User_1.default.deleteMany();
        await Customer_1.default.deleteMany();
        await Report_1.default.deleteMany();
        await Notification_1.default.deleteMany();
        await AnalyticsTrend_1.default.deleteMany();
        await DashboardMetric_1.default.deleteMany();
        console.log('Cleared existing records.');
        // Seed User
        await User_1.default.create({
            name: 'Sarah Jenkins',
            email: 'sarah@acme.com',
            password: 'password123', // Will be hashed via User pre-save hooks
            role: 'Owner',
            company: 'Acme Inc.',
            activeWorkspaceAge: 182,
        });
        console.log('Seeded Sarah Jenkins administrative user (pwd: password123).');
        // Seed Customers
        await Customer_1.default.insertMany([
            { name: 'Juliet Vane', company: 'Acme Technology', email: 'juliet@acme.com', country: 'United States', plan: 'Enterprise', revenue: 14200, status: 'Active', industry: 'Technology', lastActive: '2 mins ago', aiScore: 98, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80' },
            { name: 'Marcus Vance', company: 'Spotify Inc.', email: 'marcus@spotify.com', country: 'United Kingdom', plan: 'Pro', revenue: 5800, status: 'Active', industry: 'E-commerce', lastActive: '1 hour ago', aiScore: 92, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80' },
            { name: 'Elena Rostova', company: 'Notion Labs', email: 'elena@notion.so', country: 'Germany', plan: 'Pro', revenue: 2100, status: 'Trial', industry: 'Technology', lastActive: '3 hours ago', aiScore: 88, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80' },
            { name: 'Soren Kierk', company: 'Airbnb Ltd.', email: 'soren@airbnb.com', country: 'Denmark', plan: 'Starter', revenue: 950, status: 'Expired', industry: 'Finance', lastActive: '1 day ago', aiScore: 45, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80' },
            { name: 'Clara Oswald', company: 'Shopify Corp.', email: 'clara@shopify.com', country: 'Singapore', plan: 'Enterprise', revenue: 18400, status: 'Active', industry: 'Healthcare', lastActive: '5 mins ago', aiScore: 99, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80' },
        ]);
        console.log('Seeded CRM customer list.');
        // Seed Reports
        await Report_1.default.insertMany([
            { title: 'Revenue Report Q2', status: 'Compiled', date: 'July 8, 2026', author: 'Sarah Jenkins', size: '2.4 MB' },
            { title: 'Sales Performance Summary', status: 'Compiled', date: 'July 5, 2026', author: 'Julien Dev', size: '1.8 MB' },
            { title: 'Marketing Analytics Digest', status: 'Generating', date: 'Just now', author: 'Pulse AI', size: 'Pending' },
            { title: 'Customer Growth Forecast', status: 'Compiled', date: 'June 28, 2026', author: 'Sarah Jenkins', size: '3.1 MB' },
            { title: 'Executive Board Deck', status: 'Expired', date: 'June 15, 2026', author: 'Elena Rostova', size: '4.8 MB' },
        ]);
        console.log('Seeded executive reports.');
        // Seed Notifications
        await Notification_1.default.insertMany([
            { text: 'EMEA regional checkout transactions payment failed', date: '5m ago', type: 'Critical', color: 'bg-[#FF5A5F]/15 border-[#FF5A5F]/20 text-[#FF5A5F]' },
            { text: 'Database metrics indexing threshold exceeded', date: '1h ago', type: 'Warning', color: 'bg-[#F7B500]/15 border-[#F7B500]/20 text-[#F7B500]', read: false },
            { text: 'Acme Inc. workspace reached 10,000 monthly users limit', date: '4h ago', type: 'Milestone', color: 'bg-[#30D158]/15 border-[#30D158]/20 text-[#30D158]', read: true },
        ]);
        console.log('Seeded notifications alerts.');
        // Seed Analytics trends
        await AnalyticsTrend_1.default.insertMany([
            { label: 'Jan', value: 120, forecast: 120, lowerBound: 120, upperBound: 120 },
            { label: 'Feb', value: 135, forecast: 135, lowerBound: 135, upperBound: 135 },
            { label: 'Mar', value: 148, forecast: 148, lowerBound: 148, upperBound: 148 },
            { label: 'Apr', value: 165, forecast: 165, lowerBound: 165, upperBound: 165 },
            { label: 'May', value: 190, forecast: 190, lowerBound: 190, upperBound: 190 },
            { label: 'Jun', value: 215, forecast: 215, lowerBound: 215, upperBound: 215 },
            { label: 'Jul', value: 248, forecast: 248, lowerBound: 248, upperBound: 248 },
            { label: 'Aug', value: 0, forecast: 275, lowerBound: 250, upperBound: 300 },
            { label: 'Sep', value: 0, forecast: 310, lowerBound: 270, upperBound: 345 },
            { label: 'Oct', value: 0, forecast: 340, lowerBound: 290, upperBound: 390 },
        ]);
        console.log('Seeded forecast trend metrics.');
        // Seed Dashboard KPIs
        await DashboardMetric_1.default.insertMany([
            { title: 'Total Revenue', value: '$248,450', change: '+18.2%', isPositive: true, comparison: 'vs last month', sparkline: [30, 45, 35, 60, 50, 75, 82] },
            { title: 'Net Profit Margin', value: '$142,800', change: '+12.4%', isPositive: true, comparison: 'vs last month', sparkline: [40, 35, 55, 48, 62, 58, 70] },
            { title: 'Customer Growth', value: '+8.2%', change: '+2.4%', isPositive: true, comparison: 'vs last month', sparkline: [10, 15, 12, 18, 22, 20, 25] },
            { title: 'Conversion Rate', value: '4.92%', change: '+0.8%', isPositive: true, comparison: 'vs last month', sparkline: [3.2, 3.8, 3.5, 4.1, 4.0, 4.6, 4.92] },
            { title: 'Customer Retention', value: '98.4%', change: '+0.1%', isPositive: true, comparison: 'vs last month', sparkline: [98.1, 98.2, 98.0, 98.3, 98.1, 98.4, 98.4] },
            { title: 'AI Business Score', value: '96/100', change: '+3 points', isPositive: true, comparison: 'vs last month', sparkline: [90, 92, 91, 94, 93, 95, 96] },
        ]);
        console.log('Seeded dashboard executive metrics.');
        console.log('Database seeding successfully finished.');
        process.exit(0);
    }
    catch (error) {
        console.error(`Seeding error: ${error.message}`);
        process.exit(1);
    }
};
seedData();
