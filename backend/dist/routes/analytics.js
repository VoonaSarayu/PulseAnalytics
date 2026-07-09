"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const AnalyticsTrend_1 = __importDefault(require("../models/AnalyticsTrend"));
const db_1 = require("../config/db");
const mockStore_1 = require("../utils/mockStore");
const router = (0, express_1.Router)();
// @route   GET /api/analytics/trends
router.get('/trends', auth_1.protect, async (req, res) => {
    try {
        let trends = [];
        if (db_1.isDbConnected) {
            trends = await AnalyticsTrend_1.default.find();
        }
        if (trends.length === 0) {
            trends = mockStore_1.mockAnalyticsTrends;
        }
        res.json(trends);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   GET /api/analytics/regions
router.get('/regions', auth_1.protect, (req, res) => {
    const regions = [
        { region: 'North America', share: 45, revenue: '$111,800' },
        { region: 'European Union', share: 30, revenue: '$74,530' },
        { region: 'Asia Pacific', share: 15, revenue: '$37,265' },
        { region: 'Latin America', share: 10, revenue: '$24,855' },
    ];
    res.json(regions);
});
exports.default = router;
