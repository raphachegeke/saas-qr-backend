import express from 'express';
import User from '../models/User.js';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/:slug', async (req, res) => {
  try {
    const seller = await User.findOne({ storeSlug: req.params.slug }).select('name qrCodeUrl');

    if (!seller) return res.status(404).json({ message: 'Store not found' });

    const products = await Product.find({
      sellerId: seller._id,
      isActive: true
    });

    res.json({
      seller: {
        name: seller.name,
        qrCodeUrl: seller.qrCodeUrl
      },
      products
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;