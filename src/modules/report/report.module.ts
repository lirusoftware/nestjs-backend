import { Module } from '@nestjs/common';
import { ExpenseModule } from '../expense/expense.module.js';
import { ReportController } from './presentation/report.controller.js';
import { SyncReportUseCase } from './application/useCases/syncReportUseCase.js';
import { ReportByCategoryUseCase } from './application/useCases/reportByCategoryUseCase.js';
import { REPORT_REPOSITORY } from './domain/repository/report.repository.js';
import { BigQueryReportRepository } from './infraestructure/repository/bigquery-report.repository.js';

@Module({
  imports: [ExpenseModule],
  controllers: [ReportController],
  providers: [
    SyncReportUseCase,
    ReportByCategoryUseCase,
    { provide: REPORT_REPOSITORY, useClass: BigQueryReportRepository },
  ],
})
export class ReportModule {}