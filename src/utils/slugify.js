const slugify = require('slugify');

/**
 * Generate a URL-friendly slug from text
 * @param {string} text - Text to slugify
 * @returns {string} Generated slug
 */
function generateSlug(text) {
  return slugify(text, {
    lower: true,
    strict: true,
    trim: true,
  });
}

module.exports = {
  generateSlug,
};

