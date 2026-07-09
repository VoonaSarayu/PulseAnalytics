"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const CustomerSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    company: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
    },
    country: {
        type: String,
        default: 'United States',
    },
    plan: {
        type: String,
        enum: ['Enterprise', 'Pro', 'Starter'],
        default: 'Starter',
    },
    revenue: {
        type: Number,
        required: true,
        default: 900,
    },
    status: {
        type: String,
        enum: ['Active', 'Trial', 'Expired', 'Suspended'],
        default: 'Active',
    },
    industry: {
        type: String,
        enum: ['Technology', 'Finance', 'E-commerce', 'Healthcare'],
        default: 'Technology',
    },
    lastActive: {
        type: String,
        default: 'Just now',
    },
    aiScore: {
        type: Number,
        default: 90,
    },
    avatar: {
        type: String,
        default: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)('Customer', CustomerSchema);
