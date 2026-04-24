import Coupon from '../models/Coupon.js';
import Product from '../models/Product.js';

export const SHIPPING_FEE = 59;
export const COD_ADVANCE = 49;

export const calculateOrderTotals = async ({ items, couponCode, paymentMethod }) => {
  const ids = items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: ids } });
  const productMap = new Map(products.map((product) => [String(product._id), product]));

  const normalizedItems = items.map((item) => {
    const product = productMap.get(item.productId);
    if (!product) {
      throw new Error('Product unavailable');
    }
    if (!product.sizes.includes(item.size)) {
      throw new Error(`Size unavailable for ${product.name}`);
    }
    if (product.stock < item.quantity) {
      throw new Error(`${product.name} is out of stock`);
    }
    return {
      product: product._id,
      sku: product.sku,
      name: product.name,
      image: product.images[0],
      size: item.size,
      price: product.price,
      quantity: item.quantity
    };
  });

  const subtotal = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0;
  let shipping = SHIPPING_FEE;
  let coupon = null;

  if (couponCode) {
    coupon = await Coupon.findOne({
      code: couponCode.toUpperCase(),
      active: true,
      expiresAt: { $gt: new Date() }
    });
    if (!coupon) {
      throw new Error('Invalid coupon');
    }
    discount = Math.floor((subtotal * coupon.discountPercent) / 100);
    if (coupon.freeShipping) {
      shipping = 0;
    }
  }

  return {
    items: normalizedItems,
    couponCode: coupon?.code || '',
    totals: {
      subtotal,
      discount,
      shipping,
      total: subtotal - discount + shipping,
      codAdvance: paymentMethod === 'COD' ? COD_ADVANCE : subtotal - discount + shipping
    }
  };
};
