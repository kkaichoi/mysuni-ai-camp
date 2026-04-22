'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import NavHeader from '@/components/NavHeader'
import FileUploader from '@/components/upload/FileUploader'
import ColumnMapper from '@/components/upload/ColumnMapper'
import type { ColumnMapping, ParsedRow } from '@/types/dashboard'

type Step = 'info' | 'file' | 'mapping' | 'confirm'

function computeNps(rawScores: number[]): number {
  if (rawScores.length === 0) return 0
  const promoters = rawScores.filter(s => s >= 9).length
  const detractors = rawScores.filter(s => s <= 6).length
  return Math.round(((promoters - detractors) / rawScores.length) * 100)
}

function avg(values: number[]): number | undefined {
  const valid = values.filter(v => !isNaN(v) && v > 0)
  if (valid.length === 0) return undefined
  return Math.round((valid.reduce((a, b) => a + b, 0) / valid.length) * 100) / 100
}

export default function UploadPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('info')

  // Step 1: info
  const [courseName, setCourseName] = useState('')
  const [sessionNumber, setSessionNumber] = useState('1')
  const [sessionDate, setSessionDate] = useState('')
  const [participantCount, setParticipantCount] = useState('')

  // Step 2: file
  const [headers, setHeaders] = useState<string[]>([])
  const [rows, setRows] = useState<ParsedRow[]>([])

  // Step 3: mapping
  const [mapping, setMapping] = useState<ColumnMapping>({})

  // Step 4: saving
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  function handleParsed(h: string[], r: ParsedRow[]) {
    setHeaders(h)
    setRows(r)
    setStep('mapping')
  }

  async function handleSave() {
    setSaving(true)
    setSaveError(null)

    try {
      const qualResponses: string[] = mapping.qualitative_response
        ? rows.map(r => String(r[mapping.qualitative_response!] ?? '')).filter(Boolean)
        : []

      const satisfactionValues = mapping.overall_satisfaction
        ? rows.map(r => parseFloat(String(r[mapping.overall_satisfaction!]))).filter(v => !isNaN(v))
        : []

      const npsRawValues = mapping.nps_raw_score
        ? rows.map(r => parseFloat(String(r[mapping.nps_raw_score!]))).filter(v => !isNaN(v))
        : []

      const memberCompanies: string[] = mapping.member_company
        ? [...new Set(rows.map(r => String(r[mapping.member_company!] ?? '')).filter(Boolean))]
        : []

      const body = {
        courseName: courseName.trim(),
        sessionNumber: parseInt(sessionNumber),
        sessionDate: sessionDate || undefined,
        participantCount: parseInt(participantCount) || rows.length,
        memberCompanies,
        responseCount: rows.length,
        overallSatisfaction: avg(satisfactionValues),
        npsScore: npsRawValues.length > 0 ? computeNps(npsRawValues) : undefined,
        qualitativeResponses: qualResponses,
      }

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? '저장 실패')
      }

      const { courseId, sessionId } = await res.json()
      router.push(`/dashboard?course=${courseId}&session=${sessionId}`)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : '알 수 없는 오류')
    } finally {
      setSaving(false)
    }
  }

  const steps = [
    { id: 'info', label: '과정 정보' },
    { id: 'file', label: '파일 업로드' },
    { id: 'mapping', label: '컬럼 매핑' },
    { id: 'confirm', label: '저장' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <NavHeader />

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                s.id === step ? 'bg-blue-600 text-white'
                : steps.findIndex(x => x.id === step) > i ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-500'
              }`}>
                {steps.findIndex(x => x.id === step) > i ? '✓' : i + 1}
              </div>
              <span className={`text-sm ${s.id === step ? 'font-semibold text-gray-900' : 'text-gray-400'}`}>
                {s.label}
              </span>
              {i < steps.length - 1 && <div className="w-8 h-px bg-gray-200 mx-1" />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          {/* Step 1: Course Info */}
          {step === 'info' && (
            <div className="flex flex-col gap-4">
              <h2 className="text-base font-semibold text-gray-800">1. 과정 정보 입력</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">과정명 *</label>
                <input
                  type="text"
                  value={courseName}
                  onChange={e => setCourseName(e.target.value)}
                  placeholder="예: AI 입문 과정"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">차수 *</label>
                  <input
                    type="number"
                    min="1"
                    value={sessionNumber}
                    onChange={e => setSessionNumber(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">참여 인원</label>
                  <input
                    type="number"
                    min="0"
                    value={participantCount}
                    onChange={e => setParticipantCount(e.target.value)}
                    placeholder="파일에서 자동 집계"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">교육 날짜</label>
                <input
                  type="date"
                  value={sessionDate}
                  onChange={e => setSessionDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={() => courseName.trim() && setStep('file')}
                disabled={!courseName.trim()}
                className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                다음 →
              </button>
            </div>
          )}

          {/* Step 2: File Upload */}
          {step === 'file' && (
            <div className="flex flex-col gap-4">
              <h2 className="text-base font-semibold text-gray-800">2. 파일 업로드</h2>
              <FileUploader onParsed={handleParsed} />
              <button
                onClick={() => setStep('info')}
                className="text-sm text-gray-500 underline"
              >
                ← 이전
              </button>
            </div>
          )}

          {/* Step 3: Column Mapping */}
          {step === 'mapping' && (
            <div className="flex flex-col gap-4">
              <h2 className="text-base font-semibold text-gray-800">3. 컬럼 매핑</h2>
              <p className="text-xs text-gray-500">파일의 컬럼을 시스템 필드에 연결하세요. 해당 없는 항목은 건너뜁니다.</p>
              <ColumnMapper headers={headers} mapping={mapping} onChange={setMapping} />
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep('file')} className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50">
                  ← 이전
                </button>
                <button
                  onClick={() => setStep('confirm')}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                  다음 →
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirm + Save */}
          {step === 'confirm' && (
            <div className="flex flex-col gap-4">
              <h2 className="text-base font-semibold text-gray-800">4. 저장 확인</h2>
              <div className="bg-gray-50 rounded-lg p-4 text-sm flex flex-col gap-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">과정명</span>
                  <span className="font-medium">{courseName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">차수</span>
                  <span className="font-medium">{sessionNumber}차</span>
                </div>
                {sessionDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">날짜</span>
                    <span className="font-medium">{sessionDate}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">응답 행 수</span>
                  <span className="font-medium">{rows.length}개</span>
                </div>
              </div>

              {/* Preview */}
              {rows.length > 0 && (
                <div>
                  <p className="text-xs text-gray-500 mb-2">미리보기 (상위 3행)</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border border-gray-200 rounded">
                      <thead>
                        <tr className="bg-gray-50">
                          {headers.slice(0, 4).map(h => (
                            <th key={h} className="px-2 py-1 text-left font-medium text-gray-600 border-b border-gray-200">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.slice(0, 3).map((row, i) => (
                          <tr key={i} className="border-b border-gray-100">
                            {headers.slice(0, 4).map(h => (
                              <td key={h} className="px-2 py-1 text-gray-700 truncate max-w-24">{String(row[h] ?? '')}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {saveError && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{saveError}</p>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep('mapping')} className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50">
                  ← 이전
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      저장 중...
                    </>
                  ) : (
                    '저장하기'
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
