import { NextRequest, NextResponse } from 'next/server'
import { createCourse, getCourses, saveUploadData } from '@/lib/db/dashboard'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      courseName,
      sessionNumber,
      sessionDate,
      participantCount,
      memberCompanies,
      responseCount,
      overallSatisfaction,
      npsScore,
      qualitativeResponses,
    } = body

    if (!courseName || !sessionNumber) {
      return NextResponse.json({ error: '과정명과 차수는 필수입니다.' }, { status: 400 })
    }

    // Find or create course
    const courses = await getCourses()
    let course = courses.find(c => c.name === courseName)
    if (!course) {
      course = await createCourse(courseName)
    }

    const sessionId = await saveUploadData({
      courseId: course.id,
      sessionNumber,
      sessionDate,
      participantCount: participantCount || responseCount,
      memberCompanies: memberCompanies || [],
      responseCount,
      overallSatisfaction,
      npsScore,
      qualitativeResponses: qualitativeResponses || [],
    })

    return NextResponse.json({ courseId: course.id, sessionId })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: '저장 중 오류가 발생했습니다.', details: String(error) }, { status: 500 })
  }
}
