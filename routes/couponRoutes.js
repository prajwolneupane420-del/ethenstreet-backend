import { Router } from 'express';
import { createCoupon, getCoupons, validateCoupon } from '../controllers/couponController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.get('/:code', validateCoupon);
router.get('/', protect, authorize('admin'), getCoupons);
router.post('/', protect, authorize('admin'), createCoupon);

export default router;
