const feedbackService = require('../services/feedback.service');

/**
 * POST /feedback - Submit feedback (public)
 */
async function createFeedback(req, res, next) {
  try {
    const { name, email, rating, comment } = req.body;
    const feedback = await feedbackService.submitFeedback(name, email, rating, comment);

    res.status(201).json({
      status: 'success',
      data: feedback,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /admin/feedback - Get all feedback (admin only)
 */
async function getAllFeedback(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const offset = parseInt(req.query.offset) || 0;

    const feedbacks = await feedbackService.getAllFeedback(limit, offset);

    res.json({
      status: 'success',
      data: feedbacks,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /admin/feedback/:id/approve - Approve/reject feedback (admin only)
 */
async function approveFeedback(req, res, next) {
  try {
    const { id } = req.params;
    const { approved } = req.body;

    const feedback = await feedbackService.approveFeedback(id, approved);

    res.json({
      status: 'success',
      data: feedback,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /admin/feedback/:id - Delete feedback (admin only)
 */
async function deleteFeedback(req, res, next) {
  try {
    const { id } = req.params;
    const feedback = await feedbackService.deleteFeedback(id);

    res.json({
      status: 'success',
      data: feedback,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createFeedback,
  getAllFeedback,
  approveFeedback,
  deleteFeedback,
};
