"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const ReportSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Compiled', 'Generating', 'Expired'],
        default: 'Compiled',
    },
    date: {
        type: String,
        required: true,
        default: 'Just now',
    },
    author: {
        type: String,
        required: true,
        default: 'Sarah Jenkins',
    },
    size: {
        type: String,
        required: true,
        default: '1.2 MB',
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)('Report', ReportSchema);
