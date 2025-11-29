import express from 'express';
import upload from '../middleware/upload.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Upload QR code (Admin only)
router.post('/qrcode', authenticate, authorizeRole('admin'), upload.single('qrcode'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileUrl = `/uploads/qrcodes/${req.file.filename}`;
    res.json({ url: fileUrl, filename: req.file.filename });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Failed to upload file' });
  }
});

export default router;