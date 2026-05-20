import express from 'express';
import { login, register, me } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.post('/login', login);
router.post('/register', register);
router.get('/me', protect, me);
router.post('/forgot-password', (req, res) => res.json({ success: true, message: 'Password reset UI demo. No email was sent.' }));
export default router;
