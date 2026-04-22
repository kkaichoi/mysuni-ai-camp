import { Suspense } from 'react'
import { getCourses, getSessionsByCourse, getSurveyResult } from '@/lib/db/dashboard'
import NavHeader from '@/components/NavHeader'
import CourseSelector from '@/components/dashboard/CourseSelector'
import SessionTabs from '@/components/dashboard/SessionTabs'
import SummaryCards from '@/components/dashboard/SummaryCards'
import QuantitativeSection from '@/components/dashboard/QuantitativeSection'
import QualitativeSection from '@/components/dashboard/QualitativeSection'

interface PageProps {
  searchParams: Promise<{ course?: string; session?: string }>
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const params = await searchParams
  const courses = await getCourses()

  if (courses.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">등록된 과정이 없습니다.</p>
          <a href="/upload" className="text-blue-600 underline text-sm">데이터 업로드하기</a>
        </div>
      </div>
    )
  }

  const selectedCourseId = params.course ?? courses[0].id
  const selectedCourse = courses.find(c => c.id === selectedCourseId) ?? courses[0]

  const sessions = await getSessionsByCourse(selectedCourse.id)

  const selectedSessionId = params.session ?? sessions[sessions.length - 1]?.id ?? ''
  const selectedSession = sessions.find(s => s.id === selectedSessionId) ?? sessions[sessions.length - 1]

  const surveyResult = selectedSession ? await getSurveyResult(selectedSession.id) : null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <NavHeader
        right={
          <Suspense>
            <CourseSelector courses={courses} selectedCourseId={selectedCourse.id} />
          </Suspense>
        }
      />

      <main className="max-w-5xl mx-auto px-6 py-6 flex flex-col gap-6">
        {/* Session Tabs */}
        <Suspense>
          <SessionTabs
            sessions={sessions}
            selectedSessionId={selectedSessionId}
            courseId={selectedCourse.id}
          />
        </Suspense>

        {!selectedSession ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <p className="text-gray-500">차수 데이터가 없습니다. 데이터를 업로드해 주세요.</p>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <SummaryCards session={selectedSession} surveyResult={surveyResult} />

            {/* Quantitative */}
            <QuantitativeSection surveyResult={surveyResult} />

            {/* Qualitative + Chart */}
            <QualitativeSection sessionId={selectedSession.id} />
          </>
        )}
      </main>
    </div>
  )
}
