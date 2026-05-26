import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://helpfit:helpfit123@localhost:5432/helpfit',
});

export default pool;
