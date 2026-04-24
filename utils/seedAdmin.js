import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export const seedAdmin = async () => {
  const email = (process.env.ADMIN_EMAIL || 'admin@ethenstreet.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin@12345';
  const exists = await User.findOne({ email, role: 'admin' });
  if (exists) {
    return;
  }
  const hashed = await bcrypt.hash(password, 10);
  await User.create({
    name: 'Ethenstreet Admin',
    email,
    phone: '9999999999',
    password: hashed,
    role: 'admin'
  });
};
