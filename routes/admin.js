import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { adminOnly } from '../middleware/admin.js';

const router = express.Router();

router.get('/sellers', protect, adminOnly, async (req, res) => {
  const sellers = await User.find({ role: 'seller' })
    .select('name email storeSlug createdAt');

  res.json(sellers);
});

export default router;