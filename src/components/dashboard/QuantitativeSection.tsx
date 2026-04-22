import type { SurveyResult } from '@/types/dashboard'

interface Props {
  surveyResult: SurveyResult | null
}

function getScoreColor(score: number, max: number): string {
  const ratio = score / max
  if (ratio >= 0.8) return 'bg-green-500'
  if (ratio >= 0.6) return 'bg-orange-400'
  return 'bg-red-500'
}

function getNpsColor(nps: number): string {
  if (nps >= 50) return 'bg-green-500'
  if (nps >= 0) return 'bg-orange-400'
  return 'bg-red-500'
}

function ProgressBar({ label, value, max, displayValue, colorClass }: {
  label: string
  value: number
  max: number
  displayValue: string
  colorClass: string
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-gray-600 w-36 shrink-0">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-sm font-semibold text-gray-800 w-20 text-right shrink-0">{displayValue}</span>
    </div>
  )
}

export default function QuantitativeSection({ surveyResult }: Props) {
  if (!surveyResult) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">정량 지표</h2>
        <p className="text-sm text-gray-400">데이터가 없습니다.</p>
      </div>
    )
  }

  const { overall_satisfaction, nps_score, instructor_satisfaction } = surveyResult

  // NPS: -100 ~ 100 → 0 ~ 200 for bar (display centered)
  const npsBarValue = nps_score != null ? nps_score + 100 : 0

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">정량 지표</h2>
      <div className="flex flex-col gap-4">
        {overall_satisfaction != null && (
          <ProgressBar
            label="전반적 만족도"
            value={overall_satisfaction}
            max={5}
            displayValue={`${overall_satisfaction.toFixed(1)} / 5`}
            colorClass={getScoreColor(overall_satisfaction, 5)}
          />
        )}
        {nps_score != null && (
          <ProgressBar
            label="추천 의향 (NPS)"
            value={npsBarValue}
            max={200}
            displayValue={`${nps_score}점`}
            colorClass={getNpsColor(nps_score)}
          />
        )}
        {instructor_satisfaction && instructor_satisfaction.length > 0 && (
          <>
            {instructor_satisfaction.map(inst => (
              <ProgressBar
                key={inst.name}
                label={`강사 만족도 (${inst.name})`}
                value={inst.score}
                max={5}
                displayValue={`${inst.score.toFixed(1)} / 5`}
                colorClass={getScoreColor(inst.score, 5)}
              />
            ))}
          </>
        )}
        {surveyResult.comprehension != null && (
          <ProgressBar
            label="학습 이해도"
            value={surveyResult.comprehension}
            max={5}
            displayValue={`${surveyResult.comprehension.toFixed(1)} / 5`}
            colorClass={getScoreColor(surveyResult.comprehension, 5)}
          />
        )}
      </div>
    </div>
  )
}
