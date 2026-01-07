import express from 'express';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// ADD PRODUCT
router.post('/', protect, async (req, res) => {
  const product = await Product.create({
    sellerId: req.user.id,
    name: req.body.name,
    price: req.body.price
  });
  res.json(product);
});

// GET SELLER PRODUCTS
router.get('/', protect, async (req, res) => {
  const products = await Product.find({ sellerId: req.user.id });
  res.json(products);
});

export default router;