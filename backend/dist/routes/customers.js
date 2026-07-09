"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const Customer_1 = __importDefault(require("../models/Customer"));
const db_1 = require("../config/db");
const mockStore_1 = require("../utils/mockStore");
const router = (0, express_1.Router)();
// @route   GET /api/customers
router.get('/', auth_1.protect, async (req, res) => {
    try {
        let customers = [];
        if (db_1.isDbConnected) {
            customers = await Customer_1.default.find().sort({ createdAt: -1 });
        }
        else {
            customers = mockStore_1.mockCustomers;
        }
        res.json(customers);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// @route   POST /api/customers
router.post('/', auth_1.protect, async (req, res) => {
    const { name, company, email, plan, revenue, status, industry } = req.body;
    try {
        let customer;
        if (db_1.isDbConnected) {
            customer = await Customer_1.default.create({
                name,
                company,
                email,
                plan,
                revenue,
                status,
                industry,
            });
        }
        else {
            customer = {
                _id: 'cust_' + Math.random().toString(36).substr(2, 9),
                name,
                company,
                email,
                plan,
                revenue: Number(revenue) || 0,
                status: status || 'Active',
                industry: industry || 'Technology',
                lastActive: 'Just now',
                aiScore: 90,
                avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
            };
            mockStore_1.mockCustomers.unshift(customer);
        }
        res.status(201).json(customer);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
// @route   DELETE /api/customers/:id
router.delete('/:id', auth_1.protect, async (req, res) => {
    try {
        if (db_1.isDbConnected) {
            const customer = await Customer_1.default.findByIdAndDelete(req.params.id);
            if (!customer) {
                return res.status(404).json({ message: 'Customer not found' });
            }
        }
        else {
            const idx = mockStore_1.mockCustomers.findIndex((c) => c._id === req.params.id);
            if (idx === -1) {
                return res.status(404).json({ message: 'Customer not found' });
            }
            mockStore_1.mockCustomers.splice(idx, 1);
        }
        res.json({ message: 'Customer removed successfully' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.default = router;
