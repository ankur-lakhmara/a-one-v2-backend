const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/user.repository');
const { hashPassword, comparePassword } = require('../utils/hash');

/**
 * Login user with email and password
 */
async function login(email, password) {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const isPasswordValid = await comparePassword(password, user.password_hash);

  if (!isPasswordValid) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
}

/**
 * Create admin user (for seeding)
 */
async function createAdmin(email, password) {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    const error = new Error('User already exists');
    error.status = 409;
    throw error;
  }

  const passwordHash = await hashPassword(password);
  return userRepository.create(email, passwordHash);
}

module.exports = {
  login,
  createAdmin,
};

