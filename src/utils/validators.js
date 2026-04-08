const { z } = require('zod');

// Auth schemas
const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Feedback schemas
const createFeedbackSchema = z.object({
  name: z.string().optional().nullable(),
  email: z.string().email('Invalid email format').optional().nullable(),
  rating: z.number().int().min(1).max(5, 'Rating must be between 1 and 5'),
  comment: z.string().min(1, 'Comment is required'),
});

const approveFeedbackSchema = z.object({
  approved: z.boolean(),
});

// Blog schemas
const createBlogSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  meta_title: z.string().optional().nullable(),
  meta_description: z.string().optional().nullable(),
  image_url: z.string().url('Invalid URL format').optional().nullable(),
});

const updateBlogSchema = z.object({
  title: z.string().min(3).optional(),
  content: z.string().min(10).optional(),
  meta_title: z.string().optional().nullable(),
  meta_description: z.string().optional().nullable(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  image_url: z.string().url('Invalid URL format').optional().nullable(),
});

// Settings schemas
const updateSettingsSchema = z.object({
  settings: z.record(z.unknown()),
});

module.exports = {
  loginSchema,
  createFeedbackSchema,
  approveFeedbackSchema,
  createBlogSchema,
  updateBlogSchema,
  updateSettingsSchema,
};

