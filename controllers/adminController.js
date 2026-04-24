import Order from '../models/Order.js';
import Product from '../models/Product.js';
import ReturnRequest from '../models/ReturnRequest.js';
import Coupon from '../models/Coupon.js';
import * as XLSX from 'xlsx';

export const getSummary = async (req, res) => {
  const start = new Date();
  start.setDate(1);
  start.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [sales, outOfStock, todaysOrders, pending, ready, coupons, returns] = await Promise.all([
    Order.aggregate([
      { $match: { paymentStatus: 'paid', createdAt: { $gte: start } } },
      { $group: { _id: null, total: { $sum: '$totals.total' } } }
    ]),
    Product.countDocuments({ stock: { $lte: 0 } }),
    Order.countDocuments({ paymentStatus: 'paid', createdAt: { $gte: today } }),
    Order.countDocuments({ paymentStatus: 'paid', status: 'Pending' }),
    Order.countDocuments({ paymentStatus: 'paid', status: 'Ready to Ship' }),
    Coupon.countDocuments(),
    ReturnRequest.countDocuments({ status: 'Pending' })
  ]);

  res.json({
    monthSales: sales[0]?.total || 0,
    outOfStock,
    todaysOrders,
    pendingToShip: pending,
    readyToShip: ready,
    couponCount: coupons,
    pendingReturns: returns
  });
};

export const getOrders = async (req, res) => {
  const query = { paymentStatus: 'paid' };
  if (req.query.status) {
    query.status = req.query.status;
  }
  if (req.query.date) {
    const start = new Date(req.query.date);
    const end = new Date(req.query.date);
    end.setDate(end.getDate() + 1);
    query.createdAt = { $gte: start, $lt: end };
  }
  const orders = await Order.find(query).sort({ createdAt: -1 });
  res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order);
};

export const exportOrders = async (req, res) => {
  const orders = await Order.find({ paymentStatus: 'paid' }).sort({ createdAt: -1 });
  const rows = orders.flatMap((order) =>
    order.items.map((item) => ({
      'Customer Name': order.address.name,
      'SKU ID': item.sku,
      'Product Name': item.name,
      'Phone Number': order.address.phone,
      Address: `${order.address.line1}, ${order.address.state} ${order.address.pinCode}`,
      Size: item.size,
      Amount: item.price * item.quantity,
      'Payment Type': order.paymentMethod
    }))
  );
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), 'Orders');
  const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
  res.setHeader('Content-Disposition', 'attachment; filename=ethenstreet-orders.xlsx');
  res.type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet').send(buffer);
};
