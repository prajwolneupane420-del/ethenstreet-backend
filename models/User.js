import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    line1: String,
    state: String,
    pinCode: String
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, sparse: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'customer'], default: 'customer' },
    addresses: [addressSchema]
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
