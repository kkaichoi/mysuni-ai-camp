'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import type { Session } from '@/types/dashboard'

interface Props {
  sessions: Session[]
  selectedSessionId: string
  courseId: string
}

function formatTabLabel(session: Session): string {
  const dateStr = session.session_date
    ? new Date(session.session_date).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit' }).replace('. ', '-').replace('.', '')
    : ''
  return dateStr ? `${dateStr} ${session.session_number}차` : `${session.session_number}차`
}

export default function SessionTabs({ sessions, selectedSessionId, courseId }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleClick(sessionId: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('course', courseId)
    params.set('session', sessionId)
    router.push(`/dashboard?${params.toString()}`)
  }

  if (sessions.length === 0) {
    return <p className="text-sm text-gray-500">차수 데이터가 없습니다.</p>
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {sessions.map(session => (
        <button
          key={session.id}
          onClick={() => handleClick(session.id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            session.id === selectedSessionId
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {formatTabLabel(session)}
        </button>
      ))}
    </div>
  )
}
