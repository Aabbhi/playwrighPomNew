import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { FullConfig, FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import * as XLSX from 'xlsx';
import { loadTestData, type DataRow } from '../utils/testData';

type CaseResult = {
  status: string;
  error: string;
};

class CsvResultsReporter implements Reporter {
  private rows: DataRow[] = [];
  private readonly results = new Map<number, CaseResult>();

  onBegin(_config: FullConfig): void {
    this.rows = loadTestData();
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const rowNumber = Number(test.title.match(/^Data row (\d+) - /)?.[1]);
    if (!Number.isInteger(rowNumber)) {
      return;
    }

    const status = result.status === 'passed' ? 'Pass' : 'Failed';
    const error = result.errors.map((item) => item.message ?? '').filter(Boolean).join(' | ');
    this.results.set(rowNumber, { status, error });
  }

  onEnd(_result: FullResult): void {
    const outputPath = resolve(
      process.cwd(),
      process.env.TEST_RESULTS_CSV ?? 'test-results/data-driven-results.csv',
    );
    const outputRows = this.rows.map((row) => {
      const result = this.results.get(row.rowNumber) ?? {
        status: 'Not Run',
        error: 'Test did not run',
      };

      return { ...row.values, Status: result.status, Error: result.error };
    });
    const worksheet = XLSX.utils.json_to_sheet(outputRows);
    const csv = XLSX.utils.sheet_to_csv(worksheet);

    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, csv, 'utf8');
    console.log(`\nData-driven results written to ${outputPath}`);
  }
}

export default CsvResultsReporter;