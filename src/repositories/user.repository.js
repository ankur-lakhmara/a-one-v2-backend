const { getOne, getMany, query } = require('./db');

/**
 * Find user by email
 */
async function findByEmail(email) {
  return getOne('SELECT * FROM users WHERE email = $1', [email]);
}

/**
 * Find user by ID
 */
async function findById(id) {
  return getOne('SELECT id, email, role, created_at, updated_at FROM users WHERE id = $1', [id]);
}

/**
 * Create a new user
 */
async function create(email, passwordHash) {
  return getOne(
    'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role, created_at, updated_at',
    [email, passwordHash, 'admin']
  );
}

module.exports = {
  findByEmail,
  findById,
  create,
};

