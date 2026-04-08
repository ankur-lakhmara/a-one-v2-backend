const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false,
  },
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

/**
 * Execute a query with parameters
 * @param {string} query - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise<Object>} Query result
 */
async function query(queryText, params = []) {
  try {
    const result = await pool.query(queryText, params);
    return result;
  } catch (err) {
    console.error('Database error:', err);
    throw err;
  }
}

/**
 * Get a single row from query result
 * @param {string} queryText - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise<Object|null>} Single row or null
 */
async function getOne(queryText, params = []) {
  const result = await query(queryText, params);
  return result.rows[0] || null;
}

/**
 * Get multiple rows from query result
 * @param {string} queryText - SQL query
 * @param {Array} params - Query parameters
 * @returns {Promise<Array>} Array of rows
 */
async function getMany(queryText, params = []) {
  const result = await query(queryText, params);
  return result.rows;
}

module.exports = {
  query,
  getOne,
  getMany,
  pool,
};

