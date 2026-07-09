"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = __importDefault(require("../models/User"));
const auth_1 = require("../middleware/auth");
const db_1 = require("../config/db");
const mockStore_1 = require("../utils/mockStore");
const router = (0, express_1.Router)();
const generateToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, process.env.JWT_SECRET || 'pulse_super_secret_jwt_key_2026_demo', {
        expiresIn: (process.env.JWT_EXPIRES_IN || '7d'),
    });
};
// @route   POST /api/auth/register
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user;
        if (db_1.isDbConnected) {
            const userExists = await User_1.default.findOne({ email });
            if (userExists) {
                return res.status(400).json({ message: 'User already exists' });
            }
            user = await User_1.default.create({ name, email, password });
        }
        else {
            const userExists = mockStore_1.mockUsers.find((u) => u.email === email);
            if (userExists) {
                return res.status(400).json({ message: 'User already exists' });
            }
            const salt = await bcryptjs_1.default.genSalt(10);
            const passwordHash = await bcryptjs_1.default.hash(password, salt);
            user = {
                _id: 'user_' + Math.random().toString(36).substr(2, 9),
                name,
                email,
                passwordHash,
                role: 'Owner',
                company: 'Acme Inc.',
                activeWorkspaceAge: 1,
            };
            mockStore_1.mockUsers.push(user);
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
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        let user;
        if (db_1.isDbConnected) {
            user = await User_1.default.findOne({ email });
            if (!user || !(await user.comparePassword(password))) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }
        }
        else {
            const u = mockStore_1.mockUsers.find((u) => u.email === email);
            if (!u || !(await bcryptjs_1.default.compare(password, u.passwordHash))) {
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
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   POST /api/auth/logout
router.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out successfully' });
});
// @route   GET /api/auth/me
router.get('/me', auth_1.protect, (req, res) => {
    if (req.user) {
        res.json({
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            company: req.user.company,
            role: req.user.role,
        });
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
});
exports.default = router;
