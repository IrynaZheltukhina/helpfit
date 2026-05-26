import { Router, Response } from 'express';
import pool from '../db';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  const result = await pool.query(
    'SELECT id,name,surname,email,phone FROM users WHERE id=$1',
    [req.userId]
  );
  if (!result.rows[0]) { res.status(404).json({ error: 'Користувача не знайдено' }); return; }
  res.json(result.rows[0]);
});

export default router;
