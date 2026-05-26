import { Router, Response } from 'express';
import pool from '../db';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const result = await pool.query(
    `SELECT ci.id, p.id as product_id, p.name, p.size, p.gender, p.season
     FROM cart_items ci JOIN products p ON ci.product_id = p.id
     WHERE ci.user_id = $1 ORDER BY ci.created_at`,
    [req.userId]
  );
  res.json(result.rows);
});

router.post('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const { product_id } = req.body;
  if (!product_id) { res.status(400).json({ error: 'product_id required' }); return; }
  await pool.query(
    'INSERT INTO cart_items (user_id,product_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
    [req.userId, product_id]
  );
  res.status(201).json({ ok: true });
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  await pool.query('DELETE FROM cart_items WHERE id=$1 AND user_id=$2', [req.params.id, req.userId]);
  res.json({ ok: true });
});

router.delete('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  await pool.query('DELETE FROM cart_items WHERE user_id=$1', [req.userId]);
  res.json({ ok: true });
});

export default router;
