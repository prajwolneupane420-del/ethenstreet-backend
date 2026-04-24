import Product from '../models/Product.js';

const sampleProducts = [
  {
    sku: 'ETH-ANM-001',
    name: 'Shadow Manga Oversized Tee',
    slug: 'shadow-manga-oversized-tee',
    price: 499,
    category: 'Anime T-Shirts',
    description: 'Heavy streetwear fit with sharp manga back print and soft cotton finish.',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 18,
    featured: true
  },
  {
    sku: 'ETH-ANM-002',
    name: 'Neo Tokyo Graphic Tee',
    slug: 'neo-tokyo-graphic-tee',
    price: 599,
    category: 'Anime T-Shirts',
    description: 'Futuristic anime energy with front chest hit and oversized silhouette.',
    images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 22,
    featured: true
  },
  {
    sku: 'ETH-SUP-001',
    name: 'Hero Signal Street Tee',
    slug: 'hero-signal-street-tee',
    price: 399,
    category: 'Superhero T-Shirts',
    description: 'Minimal front emblem and bold comic back art built for everyday wear.',
    images: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 16,
    featured: true
  },
  {
    sku: 'ETH-SUP-002',
    name: 'Velocity Comic Tee',
    slug: 'velocity-comic-tee',
    price: 999,
    category: 'Superhero T-Shirts',
    description: 'Premium limited drop with elevated print depth and soft-touch fabric.',
    images: ['https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 9,
    featured: true
  }
];

export const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count) {
    return;
  }
  await Product.insertMany(sampleProducts);
};
