import 'dotenv/config';
import '../config/db.js';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env');
  process.exit(1);
}
const existing = await User.findOne({ email: ADMIN_EMAIL });
if (existing) {
  console.log('Admin already exists:', ADMIN_EMAIL);
  process.exit(0);
}
await User.create({
  name: ADMIN_NAME, email: ADMIN_EMAIL,
  password: await bcrypt.hash(ADMIN_PASSWORD, 12), role: 'admin'
});
console.log('Admin created:', ADMIN_EMAIL);
process.exit(0);
