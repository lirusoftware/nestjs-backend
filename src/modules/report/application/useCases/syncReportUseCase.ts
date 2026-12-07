import { Inject, Injectable } from '@nestjs/common';
import { ExportExpensesUseCase } from '../../../expense/application/useCases/exportExpensesUseCase.js';
import { REPORT_REPOSITORY, type ReportRepository } from '../../domain/repository/report.repository.js';

@Injectable()
export class SyncReportUseCase {
  constructor(
    private readonly exportExpenses: ExportExpensesUseCase,
    @Inject(REPORT_REPOSITORY) private readonly reportRepository: ReportRepository,
  ) {}

  async execute() {
    const expenses = await this.exportExpenses.execute();
    if (expenses.length === 0) return { synced: 0 };

    const rows = expenses.map((e) => ({
      expense_id: e.id,
      user_oid: e.user_oid,
      category: e.category,
      amount: Number(e.amount),
      status: e.status,
      created_at: e.created_at.toISOString(),
    }));

    await this.reportRepository.replaceAll(rows);
    return { synced: rows.length };
  }
}