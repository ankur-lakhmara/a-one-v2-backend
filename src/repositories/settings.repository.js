const { getOne, getMany, query } = require('./db');

/**
 * Get all settings
 */
async function getAll() {
  const rows = await getMany('SELECT key, value FROM settings ORDER BY key');
  const result = {};
  rows.forEach((row) => {
    result[row.key] = row.value;
  });
  return result;
}

/**
 * Get a single setting by key
 */
async function getByKey(key) {
  const row = await getOne('SELECT value FROM settings WHERE key = $1', [key]);
  return row ? row.value : null;
}

/**
 * Set a setting (insert or update)
 */
async function set(key, value) {
  return getOne(
    'INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2 RETURNING *',
    [key, JSON.stringify(value)]
  );
}

/**
 * Update multiple settings
 */
async function updateMany(settings) {
  const results = [];
  for (const [key, value] of Object.entries(settings)) {
    const result = await set(key, value);
    results.push(result);
  }
  return results;
}

module.exports = {
  getAll,
  getByKey,
  set,
  updateMany,
};

