import { Router } from 'express';
import { adminLogin, login, me, register, updateAddress, verifyOtp } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/verify-otp', verifyOtp);
router.post('/register', register);
router.post('/login', login);
router.post('/admin/login', adminLogin);
router.get('/me', protect, me);
router.put('/me/addresses/:index', protect, updateAddress);

export default router;
