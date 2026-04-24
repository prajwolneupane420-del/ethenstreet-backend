import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    sku: { type: String, required: true },
    name: { type: String, required: true },
    image: String,
    size: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    address: {
      name: String,
      phone: String,
      line1: String,
      state: String,
      pinCode: String
    },
    couponCode: String,
    totals: {
      subtotal: Number,
      discount: Number,
      shipping: Number,
      total: Number,
      codAdvance: Number
    },
    paymentMethod: { type: String, enum: ['COD', 'Prepaid'], required: true },
    paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
    status: {
      type: String,
      enum: ['Pending', 'Ready to Ship', 'Shipped'],
      default: 'Pending'
    },
    paymentReference: String
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
