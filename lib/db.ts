import { attachDatabasePool } from '@vercel/functions';
import { Pool } from 'pg';

// The Neon Postgres connection, for server code only. DATABASE_URL is the pooled connection string.
let pool: Pool | undefined;

export function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!pool) {
    pool = new Pool({
      // 'verify-full' is what 'require' already means to this driver; naming it avoids its deprecation warning.
      connectionString: url.replace('sslmode=require', 'sslmode=verify-full'),
      // Long enough for a database that has scaled to zero to wake up.
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 5_000,
    });
    // Lets Vercel close idle connections before it suspends the function.
    attachDatabasePool(pool);
  }
  return pool;
}
