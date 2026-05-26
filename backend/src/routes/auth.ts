import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'helpfit-secret-dev';

router.post('/register', async (req: Request, res: Response): Promise<void> => {
  const { name, surname, email, phone, password } = req.body;
  if (!name || !surname || !email || !password) {
    res.status(400).json({ error: 'Заповніть всі обов\'язкові поля' }); return;
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name,surname,email,phone,password_hash) VALUES ($1,$2,$3,$4,$5) RETURNING id,name,surname,email,phone',
      [name, surname, email, phone || null, hash]
    );
    const user = result.rows[0];
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user });
  } catch (err: unknown) {
    const pg = err as { code?: string };
    if (pg.code === '23505') res.status(409).json({ error: 'Email вже зайнятий' });
    else res.status(500).json({ error: 'Помилка сервера' });
  }
});

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  if (!email || !password) { res.status(400).json({ error: 'Вкажіть email та пароль' }); return; }
  try {
    const result = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      res.status(401).json({ error: 'Невірний email або пароль' }); return;
    }
    const { password_hash, ...safeUser } = user;
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: safeUser });
  } catch {
    res.status(500).json({ error: 'Помилка сервера' });
  }
});

export default router;
