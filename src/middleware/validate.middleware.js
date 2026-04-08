const { z } = require('zod');

/**
 * Middleware factory to validate request body/params/query against a Zod schema
 * @param {z.ZodSchema} schema - Zod schema to validate against
 * @param {string} source - 'body', 'params', or 'query'
 */
function validateMiddleware(schema, source = 'body') {
  return (req, res, next) => {
    try {
      const data = req[source];
      const validated = schema.parse(data);
      req[source] = validated;
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = validateMiddleware;

