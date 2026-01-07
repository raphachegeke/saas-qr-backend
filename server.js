import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import storeRoutes from './routes/store.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/store', storeRoutes);
app.use('/admin', adminRoutes);
// Serve static QR images
app.use('/qrs', express.static(path.join('./qrs')));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.get('/', (req, res) => {
  res.send('API running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));