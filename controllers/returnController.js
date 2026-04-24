import ReturnRequest from '../models/ReturnRequest.js';
import Order from '../models/Order.js';

export const createReturnRequest = async (req, res) => {
  const order = await Order.findOne({
    _id: req.body.orderId,
    user: req.user._id,
    paymentStatus: 'paid'
  });
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  const request = await ReturnRequest.create({
    user: req.user._id,
    order: order._id,
    reason: req.body.reason,
    contactName: req.body.contactName,
    contactPhone: req.body.contactPhone,
    contactEmail: req.body.contactEmail,
    pickupAddress: req.body.pickupAddress,
    additionalNotes: req.body.additionalNotes
  });
  res.status(201).json(request);
};

export const getMyReturnRequests = async (req, res) => {
  const requests = await ReturnRequest.find({ user: req.user._id })
    .populate('order')
    .sort({ createdAt: -1 });
  res.json(requests);
};

export const getReturnRequests = async (req, res) => {
  const requests = await ReturnRequest.find()
    .populate('user', 'name phone email')
    .populate('order')
    .sort({ createdAt: -1 });
  res.json(requests);
};

export const updateReturnRequest = async (req, res) => {
  const request = await ReturnRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!request) {
    return res.status(404).json({ message: 'Request not found' });
  }
  res.json(request);
};
