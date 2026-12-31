import { resolve } from 'node:path';
import * as XLSX from 'xlsx';

export type DataRow = {
  rowNumber: number;
  values: Record<string, string>;
};

export function getTestDataPath(): string {
  return resolve(process.cwd(), process.env.TEST_DATA_FILE ?? 'test-data/search-cases.csv');
}

export function loadTestData(filePath = getTestDataPath()): DataRow[] {
  const workbook = XLSX.readFile(filePath);
  const firstSheetName = workbook.SheetNames[0];

  if (!firstSheetName) {
    throw new Error(`No worksheet found in test data file: ${filePath}`);
  }

  const records = XLSX.utils.sheet_to_json<Record<string, unknown>>(
    workbook.Sheets[firstSheetName],
    { defval: '' },
  );

  if (records.length === 0) {
    throw new Error(`No test data rows found in: ${filePath}`);
  }

  return records.map((record, index) => ({
    rowNumber: index + 1,
    values: Object.fromEntries(
      Object.entries(record).map(([key, value]) => [key, String(value ?? '')]),
    ),
  }));
}