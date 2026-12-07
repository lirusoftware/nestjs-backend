import type { ReportRow } from '../model/report-row.model.js';
import type { CategoryTotal } from '../model/category-total.model.js';

export const REPORT_REPOSITORY = Symbol('REPORT_REPOSITORY');

export interface ReportRepository {
  replaceAll(rows: ReportRow[]): Promise<void>;
  totalsByCategory(): Promise<CategoryTotal[]>;
}