/**
 * Seed script to create initial admin user
 * Usage: npm run seed
 */

require('dotenv').config();
const authService = require('../src/services/auth.service');

async function seedAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'AdminPassword123';

    console.log('Creating admin user...');
    const admin = await authService.createAdmin(email, password);

    console.log('✓ Admin user created successfully');
    console.log(`  Email: ${admin.email}`);
    console.log(`  ID: ${admin.id}`);
    console.log(`  Role: ${admin.role}`);
    console.log('\nNote: Remember to change the default password after first login.');

    process.exit(0);
  } catch (err) {
    console.error('✗ Error creating admin user:', err.message);
    process.exit(1);
  }
}

seedAdmin();

