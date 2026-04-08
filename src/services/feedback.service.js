const feedbackRepository = require('../repositories/feedback.repository');

/**
 * Submit feedback
 */
async function submitFeedback(name, email, rating, comment) {
  return feedbackRepository.create(name, email, rating, comment);
}

/**
 * Get all feedback (admin only)
 */
async function getAllFeedback(limit = 50, offset = 0) {
  return feedbackRepository.getAll(limit, offset);
}

/**
 * Get feedback by ID
 */
async function getFeedbackById(id) {
  const feedback = await feedbackRepository.getById(id);

  if (!feedback) {
    const error = new Error('Feedback not found');
    error.status = 404;
    throw error;
  }

  return feedback;
}

/**
 * Approve feedback
 */
async function approveFeedback(id, approved) {
  const feedback = await getFeedbackById(id);
  return feedbackRepository.updateApprovalStatus(id, approved);
}

/**
 * Delete feedback
 */
async function deleteFeedback(id) {
  const feedback = await getFeedbackById(id);
  return feedbackRepository.deleteById(id);
}

/**
 * Get approved feedbacks (public)
 */
async function getApprovedFeedback(limit = 10, offset = 0) {
  return feedbackRepository.getApproved(limit, offset);
}

module.exports = {
  submitFeedback,
  getAllFeedback,
  getFeedbackById,
  approveFeedback,
  deleteFeedback,
  getApprovedFeedback,
};

