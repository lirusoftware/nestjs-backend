import { Injectable } from '@nestjs/common';
import { BigQuery } from '@google-cloud/bigquery';
import { randomUUID } from 'node:crypto';
import { rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { requireEnv } from '../../../../shared/config/require-env.js';
import type { ReportRepository } from '../../domain/repository/report.repository.js';
import type { ReportRow } from '../../domain/model/report-row.model.js';
import type { CategoryTotal } from '../../domain/model/category-total.model.js';

const TABLE = 'expenses_report';

const FIELDS = [
  { name: 'expense_id', type: 'INT64', mode: 'REQUIRED' },
  { name: 'user_oid', type: 'STRING', mode: 'REQUIRED' },
  { name: 'category', type: 'STRING', mode: 'REQUIRED' },
  { name: 'amount', type: 'NUMERIC', mode: 'REQUIRED' },
  { name: 'status', type: 'STRING', mode: 'REQUIRED' },
  { name: 'created_at', type: 'TIMESTAMP', mode: 'REQUIRED' },
];

function gcpCredentials() {
  const json = process.env.GCP_CREDENTIALS_JSON;
  return json ? JSON.parse(json) : undefined;
}

@Injectable()
export class BigQueryReportRepository implements ReportRepository {
  private readonly dataset = requireEnv('BQ_DATASET');
  private readonly bigquery = new BigQuery({ 
    projectId: requireEnv('GCP_PROJECT_ID'),
    credentials: gcpCredentials(),
  });

  async replaceAll(rows: ReportRow[]): Promise<void> {
    const file = join(tmpdir(), `expenses-${randomUUID()}.jsonl`);
    await writeFile(file, rows.map((row) => JSON.stringify(row)).join('\n'));
    try {
      await this.bigquery.dataset(this.dataset).table(TABLE).load(file, {
        sourceFormat: 'NEWLINE_DELIMITED_JSON',
        writeDisposition: 'WRITE_TRUNCATE', // reemplaza todo: no duplica
        schema: { fields: FIELDS },
      });
    } finally {
      await rm(file, { force: true });
    }
  }

  async totalsByCategory(): Promise<CategoryTotal[]> {
    const [rows] = await this.bigquery.query({
      query: `SELECT category, COUNT(*) AS quantity, CAST(SUM(amount) AS FLOAT64) AS total
              FROM \`${this.dataset}.${TABLE}\`
              GROUP BY category
              ORDER BY total DESC`,
      location: 'US',
    });
    return rows as CategoryTotal[];
  }
}