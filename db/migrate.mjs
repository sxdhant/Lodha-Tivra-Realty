// Applies db/migrations/*.sql in name order, each once.   npm run db:migrate
// Uses the direct (unpooled) connection, as schema changes should.
import { readdirSync, readFileSync } from 'node:fs';
import pg from 'pg';

const url = process.env.DATABASE_URL_UNPOOLED;
if (!url) {
  console.error('DATABASE_URL_UNPOOLED is not set. Run "neon env pull" first.');
  process.exit(1);
}

const folder = new URL('./migrations/', import.meta.url);
const client = new pg.Client({ connectionString: url.replace('sslmode=require', 'sslmode=verify-full') });
await client.connect();
try {
  await client.query(
    'CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())',
  );
  const done = new Set((await client.query('SELECT name FROM schema_migrations')).rows.map((row) => row.name));
  for (const file of readdirSync(folder).filter((name) => name.endsWith('.sql')).sort()) {
    if (done.has(file)) {
      console.log(`skipped  ${file} (already applied)`);
      continue;
    }
    await client.query('BEGIN');
    await client.query(readFileSync(new URL(file, folder), 'utf8'));
    await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
    await client.query('COMMIT');
    console.log(`applied  ${file}`);
  }
} catch (error) {
  await client.query('ROLLBACK').catch(() => {});
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
