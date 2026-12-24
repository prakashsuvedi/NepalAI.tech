import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env.SQL_HOST,
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      database: process.env.SQL_DB_NAME,
      max: 10,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 15000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 10000,
      maxUses: 7500,
    });

    global._postgresPool.on('error', (err: any) => {
      const code = String(err?.code || '');
      const message = String(err?.message || err || '');
      const isTransientIdleDisconnect =
        /Connection terminated unexpectedly|Connection terminated due to connection timeout|ECONNRESET|ETIMEDOUT|EPIPE|57P01|57P02|57P03/i.test(
          `${code} ${message}`
        );

      if (isTransientIdleDisconnect) {
        // Cloud SQL Developer Edition scales to zero when idle; pg.Pool automatically
        // evicts the dropped idle client and opens a fresh one on the next query.
        console.warn(`[SQL Pool] Idle connection recycled (${code || 'disconnected'}).`);
        return;
      }

      console.error(`[SQL Pool] Unexpected client error: ${message}`);
    });
  }
  return global._postgresPool;
};

const pool = createPool();

export const db = drizzle(pool, { schema });
export { pool };
