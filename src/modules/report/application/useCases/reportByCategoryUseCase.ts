import { Inject, Injectable } from '@nestjs/common';
import { REPORT_REPOSITORY, type ReportRepository } from '../../domain/repository/report.repository.js';

@Injectable()
export class ReportByCategoryUseCase {
  constructor(
    @Inject(REPORT_REPOSITORY) 
    private readonly reportRepository: ReportRepository
  ) {}

  execute() {
    return this.reportRepository.totalsByCategory();
  }
}