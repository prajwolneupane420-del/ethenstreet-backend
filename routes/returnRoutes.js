import { Router } from 'express';
import {
  createReturnRequest,
  getMyReturnRequests,
  getReturnRequests,
  updateReturnRequest
} from '../controllers/returnController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.get('/mine', protect, getMyReturnRequests);
router.post('/', protect, createReturnRequest);
router.get('/', protect, authorize('admin'), getReturnRequests);
router.put('/:id', protect, authorize('admin'), updateReturnRequest);

export default router;
