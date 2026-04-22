'use client'

import { useState, useEffect } from 'react'
import type { Insight, CategoryFrequency } from '@/types/dashboard'
import CategoryChart from './CategoryChart'

interface Props {
  sessionId: string
}

function InsightCard({ insight }: { insight: Insight }) {
  const sentimentConfig = {
    positive: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100 text-green-700', label: '긍정' },
    negative: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-700', label: '부정' },
    neutral: { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-100 text-gray-700', label: '중립' },
  }
  const config = sentimentConfig[insight.sentiment]

  return (
    <div className={`rounded-xl border p-4 ${config.bg} ${config.border}`}>
      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2 ${config.badge}`}>
        {config.label}
      </span>
      <p className="text-sm text-gray-800 leading-relaxed">{insight.text}</p>
    </div>
  )
}

export default function QualitativeSection({ sessionId }: Props) {
  const [insights, setInsights] = useState<Insight[]>([])
  const [categories, setCategories] = useState<CategoryFrequency[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!sessionId) return

    setLoading(true)
    setError(null)
    setInsights([])
    setCategories([])

    fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(data.error)
        } else {
          setInsights(data.insights ?? [])
          setCategories(data.categories ?? [])
        }
      })
      .catch(() => setError('네트워크 오류가 발생했습니다.'))
      .finally(() => setLoading(false))
  }, [sessionId])

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">정성 인사이트 (AI 분석)</h2>

        {loading && (
          <div className="flex items-center gap-3 text-sm text-gray-500 py-4">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span>AI가 응답을 분석 중입니다...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-700">{error}</p>
            <button
              onClick={() => {
                setLoading(true)
                setError(null)
                fetch('/api/analyze', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ sessionId }),
                })
                  .then(res => res.json())
                  .then(data => {
                    setInsights(data.insights ?? [])
                    setCategories(data.categories ?? [])
                  })
                  .catch(() => setError('네트워크 오류가 발생했습니다.'))
                  .finally(() => setLoading(false))
              }}
              className="mt-2 text-sm text-red-600 underline"
            >
              다시 시도
            </button>
          </div>
        )}

        {!loading && !error && insights.length === 0 && (
          <p className="text-sm text-gray-400">정성 응답 데이터가 없습니다.</p>
        )}

        {!loading && insights.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {insights.map((insight, i) => (
              <InsightCard key={i} insight={insight} />
            ))}
          </div>
        )}
      </div>

      {!loading && categories.length > 0 && (
        <CategoryChart categories={categories} />
      )}
    </div>
  )
}
