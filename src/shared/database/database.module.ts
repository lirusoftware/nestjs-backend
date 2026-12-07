import { Global, Inject, Logger, Module, type OnApplicationShutdown, type OnModuleInit } from '@nestjs/common';
import { type Knex } from 'knex';
import { createKnex } from './knex.factory.js';

export const KNEX = Symbol('KNEX');

@Global() // cualquier módulo puede inyectar KNEX
@Module({
  providers: [
    {
      provide: KNEX,
      useFactory: createKnex
    },
  ],
  exports: [KNEX],
})
export class DatabaseModule implements OnModuleInit, OnApplicationShutdown {
  constructor(@Inject(KNEX) private readonly db: Knex) {}

  async onModuleInit() {
    await this.db.raw('SELECT 1'); // si falla, la app no arranca
    new Logger('Database').log('Conectado a SQL Server');
  }

  async onApplicationShutdown() {
    await this.db.destroy(); // cierra las conexiones
  }
}