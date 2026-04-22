import * as XLSX from 'xlsx'
import type { ParsedRow } from '@/types/dashboard'

export function parseExcel(file: File): Promise<{ headers: string[]; rows: ParsedRow[] }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target?.result
        const workbook = XLSX.read(data, { type: 'binary' })
        const sheetName = workbook.SheetNames[0]
        const sheet = workbook.Sheets[sheetName]
        const json = XLSX.utils.sheet_to_json<ParsedRow>(sheet, { defval: '' })
        const headers = json.length > 0 ? Object.keys(json[0]) : []
        resolve({ headers, rows: json })
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = () => reject(new Error('파일 읽기 실패'))
    reader.readAsBinaryString(file)
  })
}
