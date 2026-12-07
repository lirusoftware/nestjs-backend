import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthModule } from './modules/health/health.module.js';
import { ExpenseModule } from './modules/expense/expense.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { DatabaseModule } from './shared/database/database.module.js';
import { ReportModule } from './modules/report/report.module.js';

@Module({
  imports: [
    DatabaseModule,
    HealthModule,
    ExpenseModule,
    AuthModule,
    ReportModule
  ],
  controllers: [
    AppController
  ],
  providers: [AppService],
})
export class AppModule {}
