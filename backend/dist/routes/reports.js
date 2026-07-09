"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const Report_1 = __importDefault(require("../models/Report"));
const db_1 = require("../config/db");
const mockStore_1 = require("../utils/mockStore");
const router = (0, express_1.Router)();
// @route   GET /api/reports
router.get('/', auth_1.protect, async (req, res) => {
    try {
        let reports = [];
        if (db_1.isDbConnected) {
            reports = await Report_1.default.find().sort({ createdAt: -1 });
        }
        if (reports.length === 0) {
            reports = mockStore_1.mockReports;
        }
        res.json(reports);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   POST /api/reports/generate
router.post('/generate', auth_1.protect, async (req, res) => {
    const { type, format } = req.body;
    try {
        let report;
        if (db_1.isDbConnected) {
            report = await Report_1.default.create({
                title: `${type} (${format})`,
                status: 'Compiled',
                date: 'Just now',
                author: req.user?.name || 'Sarah Jenkins',
                size: '1.2 MB',
            });
        }
        else {
            report = {
                _id: 'rep_' + Math.random().toString(36).substr(2, 9),
                title: `${type} (${format})`,
                status: 'Compiled',
                date: 'Just now',
                author: req.user?.name || 'Sarah Jenkins',
                size: '1.2 MB',
            };
            mockStore_1.mockReports.unshift(report);
        }
        res.status(201).json(report);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
// @route   POST /api/reports/schedule
router.post('/schedule', auth_1.protect, (req, res) => {
    const { reportType, frequency, destination } = req.body;
    res.status(201).json({
        id: Date.now().toString(),
        reportType,
        frequency,
        destination,
        message: 'Report delivery trigger registered',
    });
});
exports.default = router;
