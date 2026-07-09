import { Router, Response } from 'express';
import { protect, AuthRequest } from '../middleware/auth';

const router = Router();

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
router.get('/workspace', protect, (req: AuthRequest, res: Response) => {
  res.json(currentSettings);
});

// @route   PATCH /api/settings/workspace
router.patch('/workspace', protect, (req: AuthRequest, res: Response) => {
  const { workspaceName, timezone, integrations } = req.body;
  if (workspaceName !== undefined) currentSettings.workspaceName = workspaceName;
  if (timezone !== undefined) currentSettings.timezone = timezone;
  if (integrations !== undefined) currentSettings.integrations = { ...currentSettings.integrations, ...integrations };
  
  res.json(currentSettings);
});

// @route   GET /api/settings/apikeys
router.get('/apikeys', protect, (req: AuthRequest, res: Response) => {
  res.json(currentKeys);
});

// @route   POST /api/settings/apikeys
router.post('/apikeys', protect, (req: AuthRequest, res: Response) => {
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
router.delete('/apikeys/:key', protect, (req: AuthRequest, res: Response) => {
  currentKeys = currentKeys.filter((k) => k.key !== req.params.key);
  res.json({ message: 'API Key revoked successfully' });
});

export default router;
