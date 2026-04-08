const settingsService = require('../services/settings.service');

/**
 * GET /settings - Get all settings (public)
 */
async function getSettings(req, res, next) {
  try {
    const settings = await settingsService.getSettings();

    res.json({
      status: 'success',
      data: settings,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /admin/settings - Update settings (admin only)
 */
async function updateSettings(req, res, next) {
  try {
    const { settings } = req.body;
    const result = await settingsService.updateSettings(settings);

    res.json({
      status: 'success',
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSettings,
  updateSettings,
};

