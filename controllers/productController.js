import Product from '../models/Product.js';
import SiteSetting from '../models/SiteSetting.js';

const buildQuery = ({ category, maxPrice, sort, q }) => {
  const query = {};
  if (category) {
    query.category = category;
  }
  if (maxPrice) {
    query.price = { $lte: Number(maxPrice) };
  }
  if (q) {
    query.name = { $regex: q, $options: 'i' };
  }
  const sortQuery =
    sort === 'price_asc' ? { price: 1 } : sort === 'price_desc' ? { price: -1 } : { createdAt: -1 };
  return { query, sortQuery };
};

export const getProducts = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const { query, sortQuery } = buildQuery(req.query);
  const [items, total] = await Promise.all([
    Product.find(query).sort(sortQuery).skip((page - 1) * limit).limit(limit),
    Product.countDocuments(query)
  ]);
  res.json({
    items,
    pagination: {
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
      total
    }
  });
};

export const getFeaturedProducts = async (req, res) => {
  const items = await Product.find({ featured: true }).limit(8).sort({ createdAt: -1 });
  res.json(items);
};

export const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
};

export const createProduct = async (req, res) => {
  const payload = {
    ...req.body,
    images: (req.body.images || []).slice(0, 5)
  };
  const product = await Product.create(payload);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const payload = {
    ...req.body,
    images: (req.body.images || []).slice(0, 5)
  };
  const product = await Product.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
};

export const getHomeHero = async (req, res) => {
  const setting = await SiteSetting.findOne({ key: 'homeHero' });
  res.json(
    setting?.value || {
      imageUrl: '',
      title: 'Futuristic streetwear built for every drop day.',
      subtitle: 'Anime heat, superhero staples and bold silhouettes crafted for the next-gen wardrobe.',
      badge: 'Since 2019',
      hotImageUrl: '',
      hotTitle: 'Anime tees under Rs. 599'
    }
  );
};

export const upsertHomeHero = async (req, res) => {
  const setting = await SiteSetting.findOneAndUpdate(
    { key: 'homeHero' },
    { value: req.body },
    { new: true, upsert: true }
  );
  res.json(setting.value);
};
