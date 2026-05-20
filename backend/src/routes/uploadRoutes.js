import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.js';
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
router.post('/', protect, upload.single('file'), (req, res) => {
  const file = req.file;
  res.status(201).json({ success: true, data: { name: file?.originalname || 'demo-file', size: file ? `${Math.round(file.size / 1024)} KB` : '0 KB', url: '#', type: file?.mimetype || 'application/octet-stream' } });
});
export default router;
