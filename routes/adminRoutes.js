import { Router } from 'express';
import {
  exportOrders,
  getOrders,
  getSummary,
  updateOrderStatus
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.use(protect, authorize('admin'));
router.get('/summary', getSummary);
router.get('/orders', getOrders);
router.put('/orders/:id', updateOrderStatus);
router.get('/orders/export/xlsx', exportOrders);

export default router;
