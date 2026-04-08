const settingsRepository = require('../repositories/settings.repository');

/**
 * Get all settings
 */
async function getSettings() {
  return settingsRepository.getAll();
}

/**
 * Get a single setting
 */
async function getSetting(key) {
  return settingsRepository.getByKey(key);
}

/**
 * Update settings
 */
async function updateSettings(settings) {
  return settingsRepository.updateMany(settings);
}

module.exports = {
  getSettings,
  getSetting,
  updateSettings,
};

