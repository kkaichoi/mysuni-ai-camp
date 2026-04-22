'use client'

import type { ColumnMapping } from '@/types/dashboard'

interface Props {
  headers: string[]
  mapping: ColumnMapping
  onChange: (mapping: ColumnMapping) => void
}

const SYSTEM_FIELDS: { key: keyof ColumnMapping; label: string; required: boolean }[] = [
  { key: 'overall_satisfaction', label: '전반적 만족도 (0~5)', required: false },
  { key: 'nps_raw_score', label: '추천 의향 점수 (0~10)', required: false },
  { key: 'instructor_name', label: '강사 이름', required: false },
  { key: 'instructor_score', label: '강사 만족도 (0~5)', required: false },
  { key: 'comprehension', label: '학습 이해도 (0~5)', required: false },
  { key: 'revisit_intent', label: '재수강 의향 (0~5)', required: false },
  { key: 'qualitative_response', label: '자유 서술 응답', required: false },
  { key: 'member_company', label: '소속 멤버사', required: false },
]

export default function ColumnMapper({ headers, mapping, onChange }: Props) {
  function handleChange(key: keyof ColumnMapping, value: string) {
    onChange({ ...mapping, [key]: value || undefined })
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 pr-4 font-medium text-gray-600">시스템 필드</th>
            <th className="text-left py-2 font-medium text-gray-600">파일 컬럼 선택</th>
          </tr>
        </thead>
        <tbody>
          {SYSTEM_FIELDS.map(field => (
            <tr key={field.key} className="border-b border-gray-100">
              <td className="py-2 pr-4 text-gray-700">{field.label}</td>
              <td className="py-2">
                <select
                  value={mapping[field.key] ?? ''}
                  onChange={e => handleChange(field.key, e.target.value)}
                  className="w-full border border-gray-300 rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">— 선택 안 함 —</option>
                  {headers.map(h => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
