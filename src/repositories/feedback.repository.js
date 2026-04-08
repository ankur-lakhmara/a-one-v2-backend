const { getOne, getMany } = require('./db');

/**
 * Create feedback
 */
async function create(name, email, rating, comment) {
  return getOne(
    'INSERT INTO feedbacks (name, email, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, rating, comment]
  );
}

/**
 * Get all feedback (admin only)
 */
async function getAll(limit = 50, offset = 0) {
  return getMany(
    'SELECT * FROM feedbacks ORDER BY created_at DESC LIMIT $1 OFFSET $2',
    [limit, offset]
  );
}

/**
 * Get feedback by ID
 */
async function getById(id) {
  return getOne('SELECT * FROM feedbacks WHERE id = $1', [id]);
}

/**
 * Approve/reject feedback
 */
async function updateApprovalStatus(id, approved) {
  return getOne(
    'UPDATE feedbacks SET approved = $1 WHERE id = $2 RETURNING *',
    [approved, id]
  );
}

/**
 * Delete feedback
 */
async function deleteById(id) {
  return getOne('DELETE FROM feedbacks WHERE id = $1 RETURNING *', [id]);
}

/**
 * Get approved feedbacks (public)
 */
async function getApproved(limit = 10, offset = 0) {
  return getMany(
    'SELECT * FROM feedbacks WHERE approved = TRUE ORDER BY created_at DESC LIMIT $1 OFFSET $2',
    [limit, offset]
  );
}

module.exports = {
  create,
  getAll,
  getById,
  updateApprovalStatus,
  deleteById,
  getApproved,
};

