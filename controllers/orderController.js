import Order from '../models/Order.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import { calculateOrderTotals } from '../utils/pricing.js';

const decrementStock = async (items) => {
  await Promise.all(
    items.map((item) =>
      Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
    )
  );
};

export const createOrder = async (req, res) => {
  const { items, address, couponCode, paymentMethod } = req.body;
  if (!address?.name || !address?.phone || !address?.line1 || !address?.state || !address?.pinCode) {
    return res.status(400).json({ message: 'Complete delivery details' });
  }
  const pricing = await calculateOrderTotals({ items, couponCode, paymentMethod });
  const order = await Order.create({
    user: req.user._id,
    items: pricing.items,
    address,
    couponCode: pricing.couponCode,
    totals: pricing.totals,
    paymentMethod
  });
  res.status(201).json(order);
};

export const verifyPayment = async (req, res) => {
  const { orderId, paymentReference, success = true } = req.body;
  const order = await Order.findOne({ _id: orderId, user: req.user._id });
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  if (order.paymentStatus === 'paid') {
    return res.json(order);
  }
  if (!success) {
    return res.status(400).json({ message: 'Payment failed. Please try again.' });
  }
  order.paymentStatus = 'paid';
  order.paymentReference = paymentReference;
  await order.save();
  await decrementStock(order.items);
  await User.findByIdAndUpdate(req.user._id, {
    $addToSet: { addresses: order.address }
  });
  res.json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id, paymentStatus: 'paid' }).sort({ createdAt: -1 });
  res.json(orders);
};
