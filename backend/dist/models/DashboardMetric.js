"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const DashboardMetricSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    value: {
        type: String,
        required: true,
    },
    change: {
        type: String,
        required: true,
    },
    isPositive: {
        type: Boolean,
        required: true,
        default: true,
    },
    comparison: {
        type: String,
        required: true,
        default: 'vs last month',
    },
    sparkline: {
        type: [Number],
        required: true,
        default: [],
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)('DashboardMetric', DashboardMetricSchema);
