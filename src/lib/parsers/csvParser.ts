import Papa from 'papaparse'
import type { ParsedRow } from '@/types/dashboard'

export function parseCSV(file: File): Promise<{ headers: string[]; rows: ParsedRow[] }> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const headers = results.meta.fields ?? []
        resolve({ headers, rows: results.data as ParsedRow[] })
      },
      error(err) {
        reject(err)
      },
    })
  })
}
