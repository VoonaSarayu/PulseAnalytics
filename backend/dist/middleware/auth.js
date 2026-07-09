"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRoles = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const db_1 = require("../config/db");
const mockStore_1 = require("../utils/mockStore");
const protect = async (req, res, next) => {
    let token;
    // Retrieve token from request header or cookies
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }
    if (!token) {
        return res.status(419).json({ message: 'Session expired or not authorized' });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'pulse_super_secret_jwt_key_2026_demo');
        if (db_1.isDbConnected) {
            req.user = await User_1.default.findById(decoded.id).select('-password');
        }
        else {
            const u = mockStore_1.mockUsers.find((user) => user._id === decoded.id);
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
    }
    catch (error) {
        return res.status(419).json({ message: 'Authentication verification failure' });
    }
};
exports.protect = protect;
// Role authorization checker
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: `Access denied. Role validation failed.` });
        }
        next();
    };
};
exports.authorizeRoles = authorizeRoles;
