import { Router } from 'express';
import {
  createProduct,
  getHomeHero,
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  upsertHomeHero,
  updateProduct
} from '../controllers/productController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/home-hero', getHomeHero);
router.get('/:slug', getProductBySlug);
router.post('/', protect, authorize('admin'), createProduct);
router.put('/:id', protect, authorize('admin'), updateProduct);
router.put('/home-hero/content', protect, authorize('admin'), upsertHomeHero);

export default router;
