const { getOne, getMany } = require('./db');

/**
 * Create blog
 */
async function create(title, slug, content, metaTitle, metaDescription, imageUrl) {
  return getOne(
      `INSERT INTO blogs 
     (title, slug, content, meta_title, meta_description, image_url, status) 
     VALUES ($1, $2, $3, $4, $5, $6, $7) 
     RETURNING *`,
      [title, slug, content, metaTitle, metaDescription, imageUrl, 'DRAFT']
  );
}

/**
 * Get all blogs (admin - all statuses)
 */
async function getAll(limit = 50, offset = 0) {
  return getMany(
    'SELECT * FROM blogs ORDER BY created_at DESC LIMIT $1 OFFSET $2',
    [limit, offset]
  );
}

/**
 * Get published blogs (public)
 */
async function getPublished(limit = 10, offset = 0) {
  return getMany(
    'SELECT * FROM blogs WHERE status = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
    ['PUBLISHED', limit, offset]
  );
}

/**
 * Get blog by ID
 */
async function getById(id) {
  return getOne('SELECT * FROM blogs WHERE id = $1', [id]);
}

/**
 * Get blog by slug
 */
async function getBySlug(slug) {
  return getOne('SELECT * FROM blogs WHERE slug = $1', [slug]);
}

/**
 * Update blog
 */
async function update(id, data) {
  const fields = [];
  const values = [];
  let paramCount = 1;

  if (data.title !== undefined) {
    fields.push(`title = $${paramCount++}`);
    values.push(data.title);
  }
  if (data.content !== undefined) {
    fields.push(`content = $${paramCount++}`);
    values.push(data.content);
  }
  if (data.meta_title !== undefined) {
    fields.push(`meta_title = $${paramCount++}`);
    values.push(data.meta_title);
  }
  if (data.meta_description !== undefined) {
    fields.push(`meta_description = $${paramCount++}`);
    values.push(data.meta_description);
  }
  if (data.status !== undefined) {
    fields.push(`status = $${paramCount++}`);
    values.push(data.status);
  }

  if (fields.length === 0) return getById(id);

  values.push(id);
  const query = `UPDATE blogs SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
  return getOne(query, values);
}

/**
 * Delete blog
 */
async function deleteById(id) {
  return getOne('DELETE FROM blogs WHERE id = $1 RETURNING *', [id]);
}

/**
 * Check if slug exists
 */
async function slugExists(slug, excludeId = null) {
  let query = 'SELECT COUNT(*) as count FROM blogs WHERE slug = $1';
  const params = [slug];

  if (excludeId) {
    query += ' AND id != $2';
    params.push(excludeId);
  }

  const result = await getOne(query, params);
  return result.count > 0;
}

module.exports = {
  create,
  getAll,
  getPublished,
  getById,
  getBySlug,
  update,
  deleteById,
  slugExists,
};

