import { createClient } from '@/lib/supabase/server'
import type { Course, Session, SurveyResult, AiInsightsCache, QualitativeResponse, InstructorScore } from '@/types/dashboard'

export async function getCourses(): Promise<Course[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('name')
  if (error) throw error
  return data ?? []
}

export async function getSessionsByCourse(courseId: string): Promise<Session[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('course_id', courseId)
    .order('session_number')
  if (error) throw error
  return data ?? []
}

export async function getSurveyResult(sessionId: string): Promise<SurveyResult | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('survey_results')
    .select('*')
    .eq('session_id', sessionId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function getAiInsightsCache(sessionId: string): Promise<AiInsightsCache | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('ai_insights_cache')
    .select('*')
    .eq('session_id', sessionId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function saveAiInsightsCache(
  sessionId: string,
  insights: AiInsightsCache['insights'],
  categories: AiInsightsCache['categories']
): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('ai_insights_cache')
    .upsert({ session_id: sessionId, insights, categories, generated_at: new Date().toISOString() })
  if (error) throw error
}

export async function getQualitativeResponses(sessionId: string): Promise<QualitativeResponse[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('qualitative_responses')
    .select('*')
    .eq('session_id', sessionId)
  if (error) throw error
  return data ?? []
}

export interface UploadPayload {
  courseId: string
  sessionNumber: number
  sessionDate?: string
  participantCount: number
  memberCompanies: string[]
  responseCount: number
  overallSatisfaction?: number
  npsScore?: number
  instructorSatisfaction?: InstructorScore[]
  comprehension?: number
  revisitIntent?: number
  qualitativeResponses: string[]
}

export async function saveUploadData(payload: UploadPayload): Promise<string> {
  const supabase = await createClient()

  const { data: sessionData, error: sessionError } = await supabase
    .from('sessions')
    .insert({
      course_id: payload.courseId,
      session_number: payload.sessionNumber,
      session_date: payload.sessionDate || null,
      participant_count: payload.participantCount,
      member_companies: payload.memberCompanies,
    })
    .select('id')
    .single()
  if (sessionError) throw sessionError
  const sessionId = sessionData.id

  const { error: surveyError } = await supabase
    .from('survey_results')
    .insert({
      session_id: sessionId,
      response_count: payload.responseCount,
      overall_satisfaction: payload.overallSatisfaction ?? null,
      nps_score: payload.npsScore ?? null,
      instructor_satisfaction: payload.instructorSatisfaction ?? [],
      comprehension: payload.comprehension ?? null,
      revisit_intent: payload.revisitIntent ?? null,
    })
  if (surveyError) throw surveyError

  if (payload.qualitativeResponses.length > 0) {
    const rows = payload.qualitativeResponses
      .filter(r => r.trim())
      .map(r => ({ session_id: sessionId, response_text: r.trim() }))
    const { error: qualError } = await supabase.from('qualitative_responses').insert(rows)
    if (qualError) throw qualError
  }

  return sessionId
}

export async function createCourse(name: string, description?: string): Promise<Course> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .insert({ name, description })
    .select()
    .single()
  if (error) throw error
  return data
}
