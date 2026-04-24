import Coupon from '../models/Coupon.js';

export const validateCoupon = async (req, res) => {
  const coupon = await Coupon.findOne({
    code: req.params.code.toUpperCase(),
    active: true,
    expiresAt: { $gt: new Date() }
  });
  if (!coupon) {
    return res.status(404).json({ message: 'Coupon not found' });
  }
  res.json(coupon);
};

export const createCoupon = async (req, res) => {
  const coupon = await Coupon.create({
    ...req.body,
    code: req.body.code?.toUpperCase()
  });
  res.status(201).json(coupon);
};

export const getCoupons = async (req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  res.json(coupons);
};
