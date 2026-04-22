export interface Course {
  id: string
  name: string
  description?: string
  created_at: string
}

export interface Session {
  id: string
  course_id: string
  session_number: number
  session_date?: string
  participant_count: number
  member_companies: string[]
  created_at: string
}

export interface InstructorScore {
  name: string
  score: number
}

export interface SurveyResult {
  id: string
  session_id: string
  response_count: number
  overall_satisfaction?: number
  nps_score?: number
  instructor_satisfaction?: InstructorScore[]
  comprehension?: number
  revisit_intent?: number
}

export interface QualitativeResponse {
  id: string
  session_id: string
  response_text: string
  category?: string
  sentiment?: 'positive' | 'negative' | 'neutral'
}

export interface Insight {
  text: string
  sentiment: 'positive' | 'negative' | 'neutral'
}

export interface CategoryFrequency {
  category: string
  count: number
  positiveCount: number
  negativeCount: number
}

export interface AiInsightsCache {
  session_id: string
  insights: Insight[]
  categories: CategoryFrequency[]
  generated_at: string
}

export interface DashboardData {
  course: Course
  session: Session
  surveyResult: SurveyResult | null
  allSessions: Session[]
}

export interface ColumnMapping {
  overall_satisfaction?: string
  nps_raw_score?: string
  instructor_name?: string
  instructor_score?: string
  comprehension?: string
  revisit_intent?: string
  qualitative_response?: string
  participant_name?: string
  member_company?: string
}

export interface ParsedRow {
  [key: string]: string | number
}
