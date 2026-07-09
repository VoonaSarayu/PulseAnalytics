"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const NotificationSchema = new mongoose_1.Schema({
    text: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
        default: 'Just now',
    },
    type: {
        type: String,
        enum: ['Critical', 'Warning', 'Milestone'],
        default: 'Warning',
    },
    color: {
        type: String,
        required: true,
        default: 'bg-[#F7B500]/15 border-[#F7B500]/20 text-[#F7B500]',
    },
    read: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)('Notification', NotificationSchema);
