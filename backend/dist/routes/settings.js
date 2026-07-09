"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Store temporary settings in-memory for live demo consistency
let currentSettings = {
    workspaceName: 'Acme Inc.',
    timezone: 'GMT -5:00 Eastern Time',
    integrations: {
        Stripe: true,
        Slack: true,
        HubSpot: false,
        Salesforce: false,
        GoogleAnalytics: true,
        Teams: false,
        Notion: true,
        Zapier: false,
    },
};
let currentKeys = [
    { key: 'pk_live_4812...9548', created: 'July 2026', status: 'Active' },
];
// @route   GET /api/settings/workspace
router.get('/workspace', auth_1.protect, (req, res) => {
    res.json(currentSettings);
});
// @route   PATCH /api/settings/workspace
router.patch('/workspace', auth_1.protect, (req, res) => {
    const { workspaceName, timezone, integrations } = req.body;
    if (workspaceName !== undefined)
        currentSettings.workspaceName = workspaceName;
    if (timezone !== undefined)
        currentSettings.timezone = timezone;
    if (integrations !== undefined)
        currentSettings.integrations = { ...currentSettings.integrations, ...integrations };
    res.json(currentSettings);
});
// @route   GET /api/settings/apikeys
router.get('/apikeys', auth_1.protect, (req, res) => {
    res.json(currentKeys);
});
// @route   POST /api/settings/apikeys
router.post('/apikeys', auth_1.protect, (req, res) => {
    const random = Math.floor(Math.random() * 9000) + 1000;
    const newKey = {
        key: `pk_live_${random}...${random + 500}`,
        created: 'Just now',
        status: 'Active',
    };
    currentKeys.push(newKey);
    res.status(201).json(newKey);
});
// @route   DELETE /api/settings/apikeys/:key
router.delete('/apikeys/:key', auth_1.protect, (req, res) => {
    currentKeys = currentKeys.filter((k) => k.key !== req.params.key);
    res.json({ message: 'API Key revoked successfully' });
});
exports.default = router;
