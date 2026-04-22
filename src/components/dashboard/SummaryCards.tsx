import type { Session, SurveyResult } from '@/types/dashboard'

interface Props {
  session: Session
  surveyResult: SurveyResult | null
}

function Card({ label, value, unit }: { label: string; value: string | number; unit?: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-1 shadow-sm">
      <span className="text-xs text-gray-500 font-medium">{label}</span>
      <span className="text-2xl font-bold text-gray-900">
        {value}
        {unit && <span className="text-sm font-normal text-gray-500 ml-1">{unit}</span>}
      </span>
    </div>
  )
}

export default function SummaryCards({ session, surveyResult }: Props) {
  const responseCount = surveyResult?.response_count ?? 0
  const participantCount = session.participant_count
  const responseRate = participantCount > 0 ? Math.round((responseCount / participantCount) * 100) : 0

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card label="참여 인원" value={participantCount} unit="명" />
      <Card label="멤버사 수" value={session.member_companies.length} unit="사" />
      <Card label="응답 수" value={responseCount} unit="명" />
      <Card label="응답률" value={responseRate} unit="%" />
    </div>
  )
}
