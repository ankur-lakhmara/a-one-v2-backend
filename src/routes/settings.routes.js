const express = require('express');
const settingsController = require('../controllers/settings.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validateMiddleware = require('../middleware/validate.middleware');
const { updateSettingsSchema } = require('../utils/validators');

const router = express.Router();

/**
 * GET /settings
 * Get all settings (public)
 */
router.get('/', settingsController.getSettings);

/**
 * PATCH /admin/settings
 * Update settings (admin only)
 */
router.patch('/admin', authMiddleware, validateMiddleware(updateSettingsSchema), settingsController.updateSettings);

module.exports = router;
