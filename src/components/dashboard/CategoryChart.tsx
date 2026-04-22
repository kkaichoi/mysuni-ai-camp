'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { CategoryFrequency } from '@/types/dashboard'

interface Props {
  categories: CategoryFrequency[]
}

export default function CategoryChart({ categories }: Props) {
  const sorted = [...categories].sort((a, b) => b.count - a.count).slice(0, 5)

  const data = sorted.map(c => ({
    name: c.category,
    긍정: c.positiveCount,
    부정: c.negativeCount,
    중립: c.count - c.positiveCount - c.negativeCount,
  }))

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">카테고리별 빈도</h2>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="긍정" stackId="a" fill="#22c55e" />
          <Bar dataKey="부정" stackId="a" fill="#ef4444" />
          <Bar dataKey="중립" stackId="a" fill="#94a3b8" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
