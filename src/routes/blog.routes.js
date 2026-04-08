const express = require('express');
const blogController = require('../controllers/blog.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validateMiddleware = require('../middleware/validate.middleware');
const { createBlogSchema, updateBlogSchema } = require('../utils/validators');

const router = express.Router();

/**
 * POST /admin/blog
 * Create blog (admin only)
 */
router.post('/admin', authMiddleware, validateMiddleware(createBlogSchema), blogController.createBlog);

/**
 * GET /admin/blogs
 * Get all blogs (admin only)
 */
router.get('/admin', authMiddleware, blogController.getAllBlogs);

/**
 * PATCH /admin/blogs/:id
 * Update blog (admin only)
 */
router.patch('/admin/:id', authMiddleware, validateMiddleware(updateBlogSchema), blogController.updateBlog);

/**
 * DELETE /admin/blogs/:id
 * Delete blog (admin only)
 */
router.delete('/admin/:id', authMiddleware, blogController.deleteBlog);

/**
 * GET /blogs
 * Get published blogs (public)
 */
router.get('/', blogController.getPublishedBlogs);

/**
 * GET /blogs/:slug
 * Get blog by slug (public)
 */
router.get('/:slug', blogController.getBlogBySlug);

module.exports = router;
