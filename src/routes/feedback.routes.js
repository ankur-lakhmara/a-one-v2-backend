const express = require('express');
const feedbackController = require('../controllers/feedback.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validateMiddleware = require('../middleware/validate.middleware');
const { createFeedbackSchema, approveFeedbackSchema } = require('../utils/validators');
const rateLimit = require('express-rate-limit');

const router = express.Router();

// Rate limit for feedback submission (10 per hour per IP)
const feedbackLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: 'Too many feedback submissions, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * POST /feedback
 * Submit feedback (public, rate limited)
 */
router.post('/', feedbackLimiter, validateMiddleware(createFeedbackSchema), feedbackController.createFeedback);

/**
 * GET /admin/feedback
 * Get all feedback (admin only)
 */
router.get('/admin', authMiddleware, feedbackController.getAllFeedback);

/**
 * PATCH /admin/feedback/:id/approve
 * Approve/reject feedback (admin only)
 */
router.patch('/admin/:id/approve', authMiddleware, validateMiddleware(approveFeedbackSchema), feedbackController.approveFeedback);

/**
 * DELETE /admin/feedback/:id
 * Delete feedback (admin only)
 */
router.delete('/admin/:id', authMiddleware, feedbackController.deleteFeedback);

module.exports = router;
