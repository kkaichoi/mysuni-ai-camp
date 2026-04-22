-- mySUNI 교육 결과 대시보드 테이블

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  session_number INTEGER NOT NULL,
  session_date DATE,
  participant_count INTEGER DEFAULT 0,
  member_companies TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS survey_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE UNIQUE,
  response_count INTEGER DEFAULT 0,
  overall_satisfaction NUMERIC(3,2),
  nps_score INTEGER,
  instructor_satisfaction JSONB DEFAULT '[]',
  comprehension NUMERIC(3,2),
  revisit_intent NUMERIC(3,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS qualitative_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  response_text TEXT NOT NULL,
  category TEXT,
  sentiment TEXT CHECK (sentiment IN ('positive', 'negative', 'neutral')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_insights_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE UNIQUE,
  insights JSONB DEFAULT '[]',
  categories JSONB DEFAULT '[]',
  generated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed data
INSERT INTO courses (id, name, description) VALUES
  ('11111111-1111-1111-1111-111111111111', 'AI 입문 과정', 'ChatGPT와 AI 도구 실습 중심 과정'),
  ('22222222-2222-2222-2222-222222222222', 'Python 데이터 분석', '판다스·시각화 중심 실습 과정')
ON CONFLICT DO NOTHING;

INSERT INTO sessions (id, course_id, session_number, session_date, participant_count, member_companies) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 1, '2024-03-15', 45, ARRAY['삼성전자', 'LG전자', 'SK하이닉스', 'POSCO', '현대자동차']),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 2, '2024-06-20', 52, ARRAY['삼성전자', 'LG전자', 'KT', '롯데', 'CJ']),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 1, '2024-04-10', 38, ARRAY['현대자동차', 'SK하이닉스', '한화'])
ON CONFLICT DO NOTHING;

INSERT INTO survey_results (session_id, response_count, overall_satisfaction, nps_score, instructor_satisfaction, comprehension, revisit_intent) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 38, 4.2, 72, '[{"name": "김강사", "score": 4.6}, {"name": "이강사", "score": 4.3}]', 4.0, 3.9),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 44, 4.5, 82, '[{"name": "김강사", "score": 4.8}]', 4.3, 4.2),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 30, 3.9, 58, '[{"name": "박강사", "score": 4.1}]', 3.8, 3.5)
ON CONFLICT DO NOTHING;

INSERT INTO qualitative_responses (session_id, response_text, category, sentiment) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '실습 위주의 수업이 매우 유익했습니다. 실제 업무에 바로 적용할 수 있을 것 같아요.', '교육 내용', 'positive'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '강사분의 설명이 쉽고 명확했습니다. 어려운 개념도 이해하기 쉽게 가르쳐 주셨어요.', '강사', 'positive'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '시간이 조금 더 있었으면 좋겠습니다. 내용이 많아 따라가기 어려운 부분이 있었어요.', '운영', 'negative'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '커리큘럼이 체계적으로 잘 짜여져 있었습니다.', '커리큘럼', 'positive'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '강의실 환경이 쾌적하고 좋았습니다.', '환경', 'positive'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'ChatGPT 실습이 특히 도움이 많이 됐습니다.', '교육 내용', 'positive'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '다음에도 이런 과정이 있으면 꼭 참여하고 싶습니다.', '교육 내용', 'positive'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '점심 시간이 짧았습니다.', '운영', 'negative'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '실무 예시를 더 많이 다뤄줬으면 합니다.', '커리큘럼', 'negative'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '강사분이 질문에 친절하게 답해주셔서 좋았습니다.', '강사', 'positive')
ON CONFLICT DO NOTHING;
