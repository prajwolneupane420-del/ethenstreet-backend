import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { signToken } from '../utils/token.js';

const shapeAuth = (user) => ({
  token: signToken(user._id),
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    addresses: user.addresses
  }
});

export const verifyOtp = (req, res) => {
  const { otp } = req.body;
  res.json({ verified: /^\d{6}$/.test(String(otp)) });
};

export const register = async (req, res) => {
  const { name, email, phone, password, otpVerified } = req.body;
  if (!otpVerified) {
    return res.status(400).json({ message: 'OTP verification required' });
  }
  const exists = await User.findOne({ phone });
  if (exists) {
    return res.status(400).json({ message: 'Phone already registered' });
  }
  const user = await User.create({
    name,
    email: email || undefined,
    phone,
    password: await bcrypt.hash(password, 10)
  });
  res.status(201).json(shapeAuth(user));
};

export const login = async (req, res) => {
  const { identifier, password } = req.body;
  const user = await User.findOne({
    $or: [{ phone: identifier }, { email: identifier?.toLowerCase() }]
  });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  if (user.role === 'admin') {
    return res.status(403).json({ message: 'Use admin login' });
  }
  res.json(shapeAuth(user));
};

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase(), role: 'admin' });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.json(shapeAuth(user));
};

export const me = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
};

export const updateAddress = async (req, res) => {
  const index = Number(req.params.index);
  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  if (!Number.isInteger(index) || index < 0 || index >= user.addresses.length) {
    return res.status(400).json({ message: 'Invalid address index' });
  }
  user.addresses[index] = {
    ...user.addresses[index],
    ...req.body
  };
  await user.save();
  res.json(user);
};
