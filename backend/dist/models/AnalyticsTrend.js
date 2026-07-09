"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const AnalyticsTrendSchema = new mongoose_1.Schema({
    label: {
        type: String,
        required: true,
    },
    value: {
        type: Number,
        required: true,
        default: 0,
    },
    forecast: {
        type: Number,
        default: 0,
    },
    lowerBound: {
        type: Number,
        default: 0,
    },
    upperBound: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)('AnalyticsTrend', AnalyticsTrendSchema);
