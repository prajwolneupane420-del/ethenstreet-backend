import mongoose from 'mongoose';
import { seedAdmin } from '../utils/seedAdmin.js';
import { seedProducts } from '../utils/seedProducts.js';

export const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await seedAdmin();
  await seedProducts();
};
