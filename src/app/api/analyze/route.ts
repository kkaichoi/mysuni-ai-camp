import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { getAiInsightsCache, getQualitativeResponses, saveAiInsightsCache } from '@/lib/db/dashboard'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

const PROMPT_TEMPLATE = (responseTexts: string) => `\
다음은 교육 과정 수강자들의 자유 서술 응답입니다. JSON 형식으로만 응답하세요 (설명 없이 JSON만):

응답 목록:
${responseTexts}

응답 형식:
{
  "insights": [
    { "text": "핵심 인사이트 문장 (1~2줄)", "sentiment": "positive" }
  ],
  "categories": [
    { "category": "교육 내용", "count": 숫자, "positiveCount": 숫자, "negativeCount": 숫자 }
  ]
}

규칙:
- insights: 최대 5개, 수강자 응답에서 가장 중요한 내용
- categories: "교육 내용", "강사", "환경", "운영", "커리큘럼" 중에서 해당하는 것만
- sentiment: "positive" | "negative" | "neutral"`

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json()

    if (!sessionId) {
      return NextResponse.json({ error: 'sessionId가 필요합니다.' }, { status: 400 })
    }

    const cached = await getAiInsightsCache(sessionId)
    if (cached) {
      return NextResponse.json({ cached: true, insights: cached.insights, categories: cached.categories })
    }

    const responses = await getQualitativeResponses(sessionId)
    if (responses.length === 0) {
      return NextResponse.json({ cached: false, insights: [], categories: [] })
    }

    const responseTexts = responses.map(r => r.response_text).join('\n')

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })
    const result = await model.generateContent(PROMPT_TEMPLATE(responseTexts))
    const text = result.response.text()

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('No JSON found in Gemini response')
    }

    const { insights, categories } = JSON.parse(jsonMatch[0])

    await saveAiInsightsCache(sessionId, insights, categories)

    return NextResponse.json({ cached: false, insights, categories })
  } catch (error) {
    console.error('Analyze error:', error)
    return NextResponse.json(
      { error: '분석 중 오류가 발생했습니다.', details: String(error) },
      { status: 500 }
    )
  }
}
