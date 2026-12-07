import knex, { type Knex } from 'knex';
import { requireEnv } from '../config/require-env.js';

export function createKnex(): Knex {
  return knex({
    client: 'mssql',
    connection: {
      server: requireEnv('DB_HOST'),
      port: Number(requireEnv('DB_PORT')),
      database: requireEnv('DB_NAME'),
      user: requireEnv('DB_USER'),
      password: requireEnv('MSSQL_SA_PASSWORD'),
      options: { encrypt: true, trustServerCertificate: true },
    },
    pool: { min: 0, max: 10 },
  });
}