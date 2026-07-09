"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// @route   POST /api/copilot/query
router.post('/query', auth_1.protect, (req, res) => {
    const { query } = req.body;
    let aiText = "";
    let hasChart = false;
    if (query.toLowerCase().includes('revenue')) {
        aiText = "Based on local invoicing velocity and checkout transactions, Q3 forecast parameters predict an 18.4% expansion. Here is the linear path projection model:";
        hasChart = true;
    }
    else if (query.toLowerCase().includes('churn')) {
        aiText = "Identified 2 churn vectors: 3 accounts in EMEA (Trial subscriptions expiring) and 1 custom contract in South America. Recommended action: renew trial parameters.";
    }
    else {
        aiText = "Summary compiled: Monthly Recurring Revenue is stable at $248k (+18% growth). Customer acquisition and retention metrics remain high.";
    }
    res.json({ text: aiText, hasChart });
});
exports.default = router;
