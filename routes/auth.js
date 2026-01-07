import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { generateQR } from '../utils/generateQR.js';

const router = express.Router();

// helper
const createToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

// REGISTER SELLER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User exists' });

    const hashed = await bcrypt.hash(password, 10);

    const storeSlug = name.toLowerCase().replace(/\s+/g, '-');

    const storeUrl = `${process.env.BASE_URL}/store/${storeSlug}`;
const qrCodeUrl = await generateQR(storeSlug, storeUrl);

    const user = await User.create({
      name,
      email,
      password: hashed,
      storeSlug,
      qrCodeUrl
    });

    res.json({
      token: createToken(user),
      user: {
        name: user.name,
        storeSlug: user.storeSlug,
        qrCodeUrl: user.qrCodeUrl
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: 'Invalid credentials' });

  res.json({
    token: createToken(user),
    user: {
      name: user.name,
      storeSlug: user.storeSlug,
      qrCodeUrl: user.qrCodeUrl
    }
  });
});

export default router;