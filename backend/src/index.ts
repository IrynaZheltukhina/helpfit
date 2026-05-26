import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import path from 'path';
import pool from './db';
import authRoutes     from './routes/auth';
import productsRoutes from './routes/products';
import cartRoutes     from './routes/cart';
import ordersRoutes   from './routes/orders';
import profileRoutes  from './routes/profile';
import uploadRoutes   from './routes/upload';

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/upload',   uploadRoutes);
app.use('/api/auth',     authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/cart',     cartRoutes);
app.use('/api/orders',   ordersRoutes);
app.use('/api/profile',  profileRoutes);
app.get('/api/health',   (_req, res) => res.json({ status: 'ok' }));

async function seedDemoUser() {
  try {
    const existing = await pool.query('SELECT id FROM users WHERE email=$1', ['demo@helpfit.ua']);
    if ((existing.rowCount ?? 0) === 0) {
      const hash = await bcrypt.hash('demo123', 10);
      await pool.query(
        'INSERT INTO users (name,surname,email,phone,password_hash) VALUES ($1,$2,$3,$4,$5)',
        ['Оксана', 'Коваль', 'demo@helpfit.ua', '+38 (097) 123-45-67', hash]
      );
      console.log('✅ Demo user created: demo@helpfit.ua / demo123');
    }
  } catch (err) {
    console.warn('⚠️  Could not seed demo user:', err);
  }
}

async function start() {
  // Wait for DB connection
  let retries = 10;
  while (retries > 0) {
    try {
      await pool.query('SELECT 1');
      console.log('✅ Database connected');
      break;
    } catch {
      retries--;
      if (retries === 0) { console.error('❌ Database connection failed'); process.exit(1); }
      console.log(`⏳ Waiting for database... (${retries} retries left)`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  await seedDemoUser();
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
}

start();
