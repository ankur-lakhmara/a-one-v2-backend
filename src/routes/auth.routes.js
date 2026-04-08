const express = require('express');
const authController = require('../controllers/auth.controller');
const validateMiddleware = require('../middleware/validate.middleware');
const { loginSchema } = require('../utils/validators');

const router = express.Router();

/**
 * POST /auth/login
 * Login with email and password
 */
router.post('/login', validateMiddleware(loginSchema), authController.login);

module.exports = router;
