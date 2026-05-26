import { Router, Response } from 'express';
import pool from '../db';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const result = await pool.query(
    `SELECT o.id, o.status, o.created_at,
            json_agg(json_build_object('id',p.id,'name',p.name,'size',p.size)) FILTER (WHERE p.id IS NOT NULL) as items
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     LEFT JOIN products p    ON p.id = oi.product_id
     WHERE o.user_id = $1
     GROUP BY o.id ORDER BY o.created_at DESC`,
    [req.userId]
  );
  res.json(result.rows);
});

router.post('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const { surname, name, patronymic, phone, city, branch } = req.body;
  if (!surname || !name || !phone || !city || !branch) {
    res.status(400).json({ error: 'Заповніть всі поля доставки' }); return;
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const orderRes = await client.query(
      'INSERT INTO orders (user_id,surname,name,patronymic,phone,city,branch) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [req.userId, surname, name, patronymic || null, phone, city, branch]
    );
    const order = orderRes.rows[0];
    const cartItems = await client.query('SELECT product_id FROM cart_items WHERE user_id=$1', [req.userId]);
    for (const row of cartItems.rows) {
      await client.query('INSERT INTO order_items (order_id,product_id) VALUES ($1,$2)', [order.id, row.product_id]);
    }
    await client.query('DELETE FROM cart_items WHERE user_id=$1', [req.userId]);
    await client.query('COMMIT');
    res.status(201).json(order);
  } catch {
    await client.query('ROLLBACK');
    res.status(500).json({ error: 'Не вдалося оформити замовлення' });
  } finally {
    client.release();
  }
});

export default router;
