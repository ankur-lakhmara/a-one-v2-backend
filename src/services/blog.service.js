const blogRepository = require('../repositories/blog.repository');
const { generateSlug } = require('../utils/slugify');

/**
 * Create a blog post
 */
async function createBlog(title, content, metaTitle, metaDescription,image_url) {
  let slug = generateSlug(title);
  let counter = 1;

  // Ensure slug is unique
  while (await blogRepository.slugExists(slug)) {
    slug = `${generateSlug(title)}-${counter}`;
    counter++;
  }

  return blogRepository.create(title, slug, content, metaTitle, metaDescription,image_url);
}

/**
 * Get all blogs (admin - all statuses)
 */
async function getAllBlogs(limit = 50, offset = 0) {
  return blogRepository.getAll(limit, offset);
}

/**
 * Get published blogs (public)
 */
async function getPublishedBlogs(limit = 10, offset = 0) {
  return blogRepository.getPublished(limit, offset);
}

/**
 * Get blog by ID
 */
async function getBlogById(id) {
  const blog = await blogRepository.getById(id);

  if (!blog) {
    const error = new Error('Blog not found');
    error.status = 404;
    throw error;
  }

  return blog;
}

/**
 * Get blog by slug
 */
async function getBlogBySlug(slug) {
  const blog = await blogRepository.getBySlug(slug);

  if (!blog) {
    const error = new Error('Blog not found');
    error.status = 404;
    throw error;
  }

  // Only return published blogs for public access
  if (blog.status !== 'PUBLISHED') {
    const error = new Error('Blog not found');
    error.status = 404;
    throw error;
  }

  return blog;
}

/**
 * Update blog
 */
async function updateBlog(id, data) {
  const blog = await getBlogById(id);

  // If title is being changed, regenerate slug
  if (data.title && data.title !== blog.title) {
    let slug = generateSlug(data.title);
    let counter = 1;

    while (await blogRepository.slugExists(slug, id)) {
      slug = `${generateSlug(data.title)}-${counter}`;
      counter++;
    }

    data.slug = slug;
  }

  return blogRepository.update(id, data);
}

/**
 * Delete blog
 */
async function deleteBlog(id) {
  const blog = await getBlogById(id);
  return blogRepository.deleteById(id);
}

module.exports = {
  createBlog,
  getAllBlogs,
  getPublishedBlogs,
  getBlogById,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
};

