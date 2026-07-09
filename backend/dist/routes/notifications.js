"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const Notification_1 = __importDefault(require("../models/Notification"));
const db_1 = require("../config/db");
const mockStore_1 = require("../utils/mockStore");
const router = (0, express_1.Router)();
// @route   GET /api/notifications
router.get('/', auth_1.protect, async (req, res) => {
    try {
        let notifications = [];
        if (db_1.isDbConnected) {
            notifications = await Notification_1.default.find().sort({ createdAt: -1 });
        }
        if (notifications.length === 0) {
            notifications = mockStore_1.mockNotifications;
        }
        res.json(notifications);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   PATCH /api/notifications/:id/read
router.patch('/:id/read', auth_1.protect, async (req, res) => {
    try {
        if (db_1.isDbConnected) {
            const notification = await Notification_1.default.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
            if (!notification) {
                return res.status(404).json({ message: 'Notification not found' });
            }
            res.json(notification);
        }
        else {
            const notification = mockStore_1.mockNotifications.find((n) => n._id === req.params.id);
            if (!notification) {
                return res.status(404).json({ message: 'Notification not found' });
            }
            notification.read = true;
            res.json(notification);
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   DELETE /api/notifications/:id
router.delete('/:id', auth_1.protect, async (req, res) => {
    try {
        if (db_1.isDbConnected) {
            const notification = await Notification_1.default.findByIdAndDelete(req.params.id);
            if (!notification) {
                return res.status(404).json({ message: 'Notification not found' });
            }
        }
        else {
            const idx = mockStore_1.mockNotifications.findIndex((n) => n._id === req.params.id);
            if (idx === -1) {
                return res.status(404).json({ message: 'Notification not found' });
            }
            mockStore_1.mockNotifications.splice(idx, 1);
        }
        res.json({ message: 'Notification deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.default = router;
