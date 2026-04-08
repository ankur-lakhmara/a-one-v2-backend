const blogService = require('../services/blog.service');

/**
 * POST /admin/blog - Create blog (admin only)
 */
async function createBlog(req, res, next) {
  try {
    const { title, content, meta_title, meta_description, image_url } = req.body;
    const blog = await blogService.createBlog(title, content, meta_title, meta_description,image_url);
    console.log(req.body);
    res.status(201).json({
      status: 'success',
      data: blog,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /blogs - Get published blogs (public)
 */
async function getPublishedBlogs(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const offset = parseInt(req.query.offset) || 0;

    const blogs = await blogService.getPublishedBlogs(limit, offset);

    res.json({
      status: 'success',
      data: blogs,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /admin/blogs - Get all blogs (admin only)
 */
async function getAllBlogs(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const offset = parseInt(req.query.offset) || 0;

    const blogs = await blogService.getAllBlogs(limit, offset);

    res.json({
      status: 'success',
      data: blogs,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /blogs/:slug - Get blog by slug (public)
 */
async function getBlogBySlug(req, res, next) {
  try {
    const { slug } = req.params;
    const blog = await blogService.getBlogBySlug(slug);

    res.json({
      status: 'success',
      data: blog,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /admin/blogs/:id - Update blog (admin only)
 */
async function updateBlog(req, res, next) {
  try {
    const { id } = req.params;
    const data = req.body;

    const blog = await blogService.updateBlog(id, data);

    res.json({
      status: 'success',
      data: blog,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /admin/blogs/:id - Delete blog (admin only)
 */
async function deleteBlog(req, res, next) {
  try {
    const { id } = req.params;
    const blog = await blogService.deleteBlog(id);

    res.json({
      status: 'success',
      data: blog,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createBlog,
  getPublishedBlogs,
  getAllBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
};

