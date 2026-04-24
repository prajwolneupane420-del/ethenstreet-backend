import { Router } from 'express';
import { createOrder, getMyOrders, verifyPayment } from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/', protect, createOrder);
router.post('/verify-payment', protect, verifyPayment);
router.get('/mine', protect, getMyOrders);

export default router;
