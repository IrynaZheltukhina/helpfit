import { Router, Request, Response } from 'express';
import pool from '../db';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', async (req: Request, res: Response): Promise<void> => {
  const { category, season, size, gender } = req.query;
  const conditions: string[] = [];
  const params: unknown[] = [];
  let i = 1;
  if (category) { conditions.push(`category = $${i++}`); params.push(category); }
  if (season)   { conditions.push(`season   = $${i++}`); params.push(season); }
  if (size)     { conditions.push(`size LIKE $${i++}`); params.push(`%${size}%`); }
  if (gender)   { conditions.push(`gender   = $${i++}`); params.push(gender); }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const result = await pool.query(`SELECT * FROM products ${where} ORDER BY id`, params);
  res.json(result.rows);
});

router.get('/count', async (_req: Request, res: Response): Promise<void> => {
  const r = await pool.query('SELECT COUNT(*) FROM products');
  res.json({ count: parseInt(r.rows[0].count) });
});

router.post('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, category, size, gender, season, image_url } = req.body;
  if (!name || !category) { res.status(400).json({ error: 'Назва та категорія обов\'язкові' }); return; }
  const result = await pool.query(
    'INSERT INTO products (name,category,size,gender,season,image_url,donor_id) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
    [name, category, size || null, gender || null, season || null, image_url || null, req.userId]
  );
  res.status(201).json(result.rows[0]);
});

export default router;
