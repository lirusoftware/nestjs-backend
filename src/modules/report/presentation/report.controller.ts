import { Controller, Get, HttpCode, Post } from '@nestjs/common';
import { Roles } from '../../auth/presentation/decorators/roles.decorator.js';
import { Role } from '../../../shared/auth/role.enum.js';
import { SyncReportUseCase } from '../application/useCases/syncReportUseCase.js';
import { ReportByCategoryUseCase } from '../application/useCases/reportByCategoryUseCase.js';

@Roles(Role.ADMIN)
@Controller('reports')
export class ReportController {
  constructor(
    private readonly syncReport: SyncReportUseCase,
    private readonly reportByCategory: ReportByCategoryUseCase,
  ) {}

  @Post('sync')
  @HttpCode(200)
  sync() {
    return this.syncReport.execute();
  }

  @Get('by-category')
  byCategory() {
    return this.reportByCategory.execute();
  }
}