'use client'

import { useRef, useState } from 'react'
import { parseCSV } from '@/lib/parsers/csvParser'
import { parseExcel } from '@/lib/parsers/excelParser'
import type { ParsedRow } from '@/types/dashboard'

interface Props {
  onParsed: (headers: string[], rows: ParsedRow[]) => void
}

export default function FileUploader({ onParsed }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function processFile(file: File) {
    setError(null)
    if (file.size > 10 * 1024 * 1024) {
      setError('파일 크기가 10MB를 초과합니다.')
      return
    }

    try {
      let result: { headers: string[]; rows: ParsedRow[] }
      const ext = file.name.split('.').pop()?.toLowerCase()
      if (ext === 'csv') {
        result = await parseCSV(file)
      } else if (ext === 'xlsx' || ext === 'xls') {
        result = await parseExcel(file)
      } else {
        setError('CSV 또는 Excel 파일만 지원합니다.')
        return
      }
      setFileName(file.name)
      onParsed(result.headers, result.rows)
    } catch {
      setError('파일 파싱에 실패했습니다. 파일 형식을 확인해 주세요.')
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  return (
    <div>
      <div
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
          dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
        }`}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={handleInputChange}
        />
        <div className="text-4xl mb-3">📄</div>
        {fileName ? (
          <p className="text-sm font-medium text-green-700">✓ {fileName}</p>
        ) : (
          <>
            <p className="text-sm font-medium text-gray-700">CSV 또는 Excel 파일을 드래그하거나 클릭하여 선택</p>
            <p className="text-xs text-gray-400 mt-1">최대 10MB</p>
          </>
        )}
      </div>
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  )
}
