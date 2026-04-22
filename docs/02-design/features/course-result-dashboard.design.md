# course-result-dashboard Design Document

> **Summary**: 교육 과정 서베이 결과 대시보드 — 정량/정성 지표 시각화 + AI 인사이트
>
> **Project**: mysuni-ai-camp
> **Version**: 0.1.0
> **Author**: kkeychoi@gmail.com
> **Date**: 2026-04-22
> **Status**: Approved
> **Planning Doc**: [course-result-dashboard.plan.md](../01-plan/features/course-result-dashboard.plan.md)

---

## Context Anchor

| Key | Value |
|-----|-------|
| **WHY** | 교육 효과를 체계적으로 측정·공유하여 지속 개선 루프를 만들기 위함 |
| **WHO** | 교육 담당자(주 사용자), 멤버사 HR 관계자(리포트 수신자) |
| **RISK** | CSV 컬럼 형식 불일치, Claude API 응답 지연, 정성 응답 개인정보 처리 |
| **SUCCESS** | 과정 종료 후 30분 이내 공유 가능한 결과 리포트; AI 인사이트 80% 유용성; 업로드 성공률 95% |
| **SCOPE** | MVP: 데이터 입력→분석→시각화 (출력/공유/비교/Google Forms는 v2) |

---

## 1. Overview

### 1.1 Design Goals

- Supabase 기존 인프라를 최대 활용하여 신규 DB 설정 최소화
- Next.js App Router Server Components + Client Components 적절히 혼합
- CSV/Excel 업로드 → Supabase 저장 → Claude API 분석 → 차트 렌더링 파이프라인

### 1.2 Design Principles

- 단일 책임 원칙: 파싱 / DB / AI분석 / UI 로직을 분리
- 성능: 정성 분석은 비동기 처리, 나머지는 초기 로딩 3초 이내
- 보안: Supabase RLS로 인증 담당자만 원문 접근

---

## 2. Architecture (Option C: Pragmatic)

### 2.0 Architecture Selection

**Selected**: Option C — Pragmatic Balance

| Criteria | Option A: Minimal | Option B: Clean | **Option C: Pragmatic** |
|----------|:-:|:-:|:-:|
| New Files | ~10 | ~25 | ~18 |
| Complexity | Low | High | **Medium** |
| Maintainability | Medium | High | **High** |
| Effort | Low | High | **Medium** |

**Rationale**: Supabase 기존 코드 재사용 + 기능별 컴포넌트 분리로 유지보수성 확보

### 2.1 Component Diagram

```
Browser
  │
  ├── /dashboard?course=X&session=Y  (Server Component + Client Island)
  │     ├── CourseSelector (Client) ──→ URL querystring
  │     ├── SessionTabs (Client) ──→ URL querystring
  │     ├── SummaryCards (Server) ──→ Supabase
  │     ├── QuantitativeSection (Server) ──→ Supabase
  │     └── QualitativeSection (Client) ──→ /api/analyze
  │
  ├── /upload  (Client Component)
  │     ├── FileUploader ──→ PapaParse / xlsx
  │     ├── ColumnMapper ──→ 수동 매핑 UI
  │     └── UploadConfirm ──→ Supabase INSERT
  │
  └── /api/analyze  (Server-only API Route)
        └── Claude API (claude-sonnet-4-6)
              └── Supabase (캐싱된 인사이트 조회/저장)
```

### 2.2 Data Flow

```
CSV/Excel 업로드
  → FileUploader (클라이언트 파싱)
  → ColumnMapper (컬럼 매핑)
  → POST /upload action (Server Action)
  → Supabase INSERT (courses, sessions, survey_results, qualitative_responses)

대시보드 조회
  → GET /dashboard?course=X&session=Y
  → Server Component: Supabase 정량 데이터 fetch
  → Client: /api/analyze 호출 (캐시 미스 시 Claude API)
  → Recharts 렌더링
```

### 2.3 Dependencies

| Component | Depends On | Purpose |
|-----------|-----------|---------|
| QualitativeSection | /api/analyze | AI 인사이트 비동기 fetch |
| /api/analyze | Supabase + Claude API | 캐시 조회 → 없으면 AI 분석 |
| FileUploader | PapaParse, xlsx | 클라이언트 파일 파싱 |
| SummaryCards | Supabase | 서버 fetch |

---

## 3. Data Model

### 3.1 Supabase 테이블 스키마

```sql
-- 과정 테이블
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 차수 테이블
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  session_number INTEGER NOT NULL,
  session_date DATE,
  participant_count INTEGER DEFAULT 0,
  member_companies TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 정량 서베이 결과
CREATE TABLE survey_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  response_count INTEGER DEFAULT 0,
  overall_satisfaction NUMERIC(3,2),   -- 0.00 ~ 5.00
  nps_score INTEGER,                    -- -100 ~ 100
  instructor_satisfaction JSONB,        -- [{name, score}]
  comprehension NUMERIC(3,2),
  revisit_intent NUMERIC(3,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 정성 응답 (원문)
CREATE TABLE qualitative_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  response_text TEXT NOT NULL,
  category TEXT,
  sentiment TEXT CHECK (sentiment IN ('positive', 'negative', 'neutral')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI 분석 결과 캐시
CREATE TABLE ai_insights_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE UNIQUE,
  insights JSONB,        -- [{text, sentiment}]
  categories JSONB,      -- [{category, count, positiveCount, negativeCount}]
  generated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.2 TypeScript 타입 정의

```typescript
// src/types/dashboard.ts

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
  aiInsights: AiInsightsCache | null
  allSessions: Session[]
}
```

---

## 4. API Specification

### 4.1 Next.js API Routes

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | /api/analyze | Claude API 정성 분석 (캐싱 포함) | Server-side |
| POST | /api/upload | 파일 데이터 Supabase 저장 (Server Action) | Client → Server |

### 4.2 POST /api/analyze

**Request:**
```json
{
  "sessionId": "uuid",
  "responses": ["응답 텍스트1", "응답 텍스트2", "..."]
}
```

**Response (200 OK) — 캐시 히트:**
```json
{
  "cached": true,
  "insights": [
    { "text": "주요 인사이트 문장", "sentiment": "positive" }
  ],
  "categories": [
    { "category": "교육 내용", "count": 15, "positiveCount": 12, "negativeCount": 3 }
  ]
}
```

**Response (200 OK) — Claude API 신규 분석:**
```json
{
  "cached": false,
  "insights": [...],
  "categories": [...]
}
```

**Error Responses:**
- `400`: sessionId 또는 responses 누락
- `500`: Claude API 오류

### 4.3 Claude API 프롬프트 설계

```
시스템: 한국어 교육 서베이 분석 전문가. 응답에서 핵심 인사이트를 추출하고 카테고리로 분류한다.

유저: 다음은 교육 과정 수강자들의 자유 서술 응답입니다:
[응답 목록]

JSON 형식으로 응답하세요:
{
  "insights": [최대 5개의 핵심 인사이트 문장],
  "categories": [
    {
      "category": "교육 내용|강사|환경|운영|커리큘럼",
      "count": 숫자,
      "positiveCount": 숫자,
      "negativeCount": 숫자
    }
  ]
}
```

---

## 5. UI/UX Design

### 5.1 Screen Layout — Dashboard (/dashboard)

```
┌──────────────────────────────────────────────────────────┐
│  mySUNI 교육 결과 대시보드                 [과정 선택▼]  │
├──────────────────────────────────────────────────────────┤
│  [2024-03 1차] [2024-06 2차] [2024-09 3차]               │
├──────────────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │참여 인원  │ │멤버사 수 │ │응답 수   │ │응답률    │   │
│  │   45명   │ │  12사   │ │  38명   │ │  84%    │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
├──────────────────────────────────────────────────────────┤
│  정량 지표                                               │
│  전반적 만족도  ████████░░  4.2/5                        │
│  추천 의향(NPS) ██████████  82점                         │
│  강사 만족도    █████████░  4.6/5                        │
├──────────────────────────────────────────────────────────┤
│  정성 인사이트 (AI 분석)                                 │
│  ┌────────────────┐ ┌────────────────┐ ┌──────────────┐ │
│  │ 실습 중심의    │ │ 강사 전달력이  │ │ 교재가 체계  │ │
│  │ 커리큘럼이 좋았│ │ 매우 뛰어났음  │ │ 적이었음     │ │
│  └────────────────┘ └────────────────┘ └──────────────┘ │
├──────────────────────────────────────────────────────────┤
│  카테고리별 빈도                                         │
│  교육 내용  ████████████  35                             │
│  강사       ████████      22                             │
│  커리큘럼   █████         15                             │
│  운영       ███            8                             │
│  환경       ██             5                             │
└──────────────────────────────────────────────────────────┘
```

### 5.2 Screen Layout — Upload (/upload)

```
┌──────────────────────────────────────────────────────────┐
│  데이터 업로드                                           │
├──────────────────────────────────────────────────────────┤
│  1. 과정 선택/생성                                       │
│     [과정명 입력] [차수 선택]                            │
├──────────────────────────────────────────────────────────┤
│  2. 파일 업로드                                          │
│     ┌──────────────────────────────┐                     │
│     │  CSV / Excel 파일을 여기에   │                     │
│     │  드래그하거나 클릭하세요     │                     │
│     └──────────────────────────────┘                     │
├──────────────────────────────────────────────────────────┤
│  3. 컬럼 매핑                                            │
│     파일 컬럼          →  시스템 필드                    │
│     [전반적 만족도 ▼]  →  overall_satisfaction           │
│     [추천 의향    ▼]  →  nps_raw_score                  │
│     [자유 의견    ▼]  →  qualitative_response            │
├──────────────────────────────────────────────────────────┤
│  4. 미리보기 + 저장                                      │
│     [저장] 버튼                                          │
└──────────────────────────────────────────────────────────┘
```

### 5.3 Component List

| Component | Location | Responsibility |
|-----------|----------|----------------|
| `CourseSelector` | `src/components/dashboard/CourseSelector.tsx` | 과정 드롭다운, URL 업데이트 |
| `SessionTabs` | `src/components/dashboard/SessionTabs.tsx` | 차수 탭 UI, URL 업데이트 |
| `SummaryCards` | `src/components/dashboard/SummaryCards.tsx` | 4개 요약 카드 |
| `QuantitativeSection` | `src/components/dashboard/QuantitativeSection.tsx` | Progress Bar 지표 3개 |
| `QualitativeSection` | `src/components/dashboard/QualitativeSection.tsx` | AI 인사이트 카드 + 로딩 |
| `CategoryChart` | `src/components/dashboard/CategoryChart.tsx` | Recharts Bar Chart |
| `FileUploader` | `src/components/upload/FileUploader.tsx` | 파일 드래그앤드롭 |
| `ColumnMapper` | `src/components/upload/ColumnMapper.tsx` | 컬럼 매핑 UI |
| `UploadProgress` | `src/components/upload/UploadProgress.tsx` | 저장 진행 상태 |

### 5.4 Page UI Checklist

#### Dashboard (/dashboard)

- [ ] Dropdown: 과정 선택 드롭다운 (courses 테이블 목록)
- [ ] Tabs: 차수 탭 (session_number, session_date 표시)
- [ ] Card: 참여 인원 (participant_count)
- [ ] Card: 멤버사 수 (member_companies.length)
- [ ] Card: 응답 수 (response_count)
- [ ] Card: 응답률 (response_count / participant_count * 100, %)
- [ ] Progress Bar: 전반적 만족도 (0~5, 색상: 4.0↑ 초록, 3.0~3.9 주황, ~2.9 빨강)
- [ ] Progress Bar: NPS 점수 (-100~+100 표시)
- [ ] Progress Bar: 강사 만족도 (instructor_satisfaction 배열, 강사별 표시)
- [ ] Card x3~5: AI 인사이트 카드 (text + sentiment 배지)
- [ ] Loading Spinner: AI 분석 로딩 중
- [ ] Bar Chart: 카테고리 빈도 상위 5개 (Recharts, 긍정 초록/부정 빨강)
- [ ] Empty State: 데이터 없는 경우 안내 메시지

#### Upload (/upload)

- [ ] Input: 과정명 입력 또는 기존 과정 선택
- [ ] Input: 차수 번호, 날짜 입력
- [ ] Dropzone: CSV/Excel 파일 업로드 영역
- [ ] Table: 컬럼 매핑 UI (파일 컬럼 → 시스템 필드 선택)
- [ ] Preview: 파싱된 데이터 미리보기 (상위 5행)
- [ ] Button: 저장 버튼
- [ ] Progress: 저장 진행률 표시
- [ ] Toast: 성공/실패 알림

---

## 6. Error Handling

### 6.1 Error Scenarios

| Scenario | Handling |
|----------|----------|
| Claude API 타임아웃/오류 | 오류 메시지 표시 + "다시 시도" 버튼 |
| CSV 파싱 오류 | 파싱 오류 라인 표시 + 수정 안내 |
| Supabase 저장 실패 | toast 오류 + 재시도 |
| 빈 데이터 상태 | "아직 데이터가 없습니다. 업로드하세요" 안내 |
| 네트워크 오류 | 연결 오류 UI |

### 6.2 Error Response Format (API Route)

```json
{
  "error": "Error message",
  "details": "optional details"
}
```

---

## 7. Security Considerations

- [ ] Supabase RLS: qualitative_responses는 인증 사용자만 접근
- [ ] ANTHROPIC_API_KEY는 server-only (클라이언트에 노출 금지)
- [ ] 파일 업로드 크기 제한 (10MB)
- [ ] 입력값 sanitization (XSS 방지)

---

## 8. Test Plan

### 8.1 Test Scope

| Type | Target | Tool | Phase |
|------|--------|------|-------|
| L1: API | /api/analyze endpoint | curl | Do |
| L2: UI Action | 파일 업로드, 드롭다운, 탭 전환 | 브라우저 수동 | Do |
| L3: E2E | 전체 업로드→대시보드 플로우 | 수동 | Do |

### 8.2 L1: API Test Scenarios

| # | Endpoint | Method | Test | Expected |
|---|----------|--------|------|----------|
| 1 | /api/analyze | POST | 유효한 sessionId + responses | 200, insights 배열 반환 |
| 2 | /api/analyze | POST | sessionId 누락 | 400 오류 |
| 3 | /api/analyze | POST | 캐시된 sessionId | 200, cached: true |

### 8.3 L2: UI Action Test Scenarios

| # | Page | Action | Expected |
|---|------|--------|----------|
| 1 | /dashboard | 과정 드롭다운 클릭 | URL querystring 변경, 데이터 갱신 |
| 2 | /dashboard | 차수 탭 클릭 | 탭 활성화, 데이터 갱신 |
| 3 | /dashboard | 페이지 로드 | Summary Cards, 차트 렌더링 |
| 4 | /upload | CSV 파일 드래그앤드롭 | 컬럼 매핑 UI 표시 |
| 5 | /upload | 저장 버튼 클릭 | 성공 toast, /dashboard 리디렉션 |

### 8.4 Seed Data Requirements

| Entity | Minimum Count | Key Fields |
|--------|:------------:|------------|
| courses | 2 | name |
| sessions | 3 | course_id, session_number, participant_count |
| survey_results | 3 | session_id, overall_satisfaction, nps_score |
| qualitative_responses | 20+ | session_id, response_text |

---

## 9. Clean Architecture

### 9.1 Layer Structure (Option C: Pragmatic)

| Layer | Location |
|-------|----------|
| Presentation | `src/app/`, `src/components/` |
| Application | `src/lib/db/`, `src/lib/parsers/` |
| Domain | `src/types/dashboard.ts` |
| Infrastructure | `src/lib/supabase/`, `/api/analyze` |

### 9.2 This Feature's Layer Assignment

| Component | Layer | Location |
|-----------|-------|----------|
| CourseSelector, SessionTabs 등 | Presentation | `src/components/dashboard/` |
| FileUploader, ColumnMapper 등 | Presentation | `src/components/upload/` |
| Supabase CRUD 함수 | Application | `src/lib/db/dashboard.ts` |
| CSV/Excel 파서 | Application | `src/lib/parsers/` |
| Course, Session, SurveyResult 타입 | Domain | `src/types/dashboard.ts` |
| Supabase 클라이언트 | Infrastructure | `src/lib/supabase/` (기존) |
| Claude API 라우트 | Infrastructure | `src/app/api/analyze/route.ts` |

---

## 10. Coding Convention Reference

### 10.1 This Feature's Conventions

| Item | Convention |
|------|-----------|
| Component naming | PascalCase (예: `SummaryCards.tsx`) |
| File naming | PascalCase.tsx (컴포넌트), camelCase.ts (유틸) |
| Folder naming | kebab-case (예: `dashboard/`, `upload/`) |
| Supabase fetch | Server Component에서 직접 fetch (가능하면) |
| Client state | `useState`, `useSearchParams` 활용 |

---

## 11. Implementation Guide

### 11.1 File Structure

```
src/
├── app/
│   ├── dashboard/
│   │   └── page.tsx              # 대시보드 메인 (Server Component)
│   ├── upload/
│   │   └── page.tsx              # 업로드 페이지 (Client Component)
│   └── api/
│       └── analyze/
│           └── route.ts          # Claude API Route
├── components/
│   ├── dashboard/
│   │   ├── CourseSelector.tsx
│   │   ├── SessionTabs.tsx
│   │   ├── SummaryCards.tsx
│   │   ├── QuantitativeSection.tsx
│   │   ├── QualitativeSection.tsx
│   │   └── CategoryChart.tsx
│   └── upload/
│       ├── FileUploader.tsx
│       ├── ColumnMapper.tsx
│       └── UploadProgress.tsx
├── lib/
│   ├── supabase/                 # 기존 코드 유지
│   ├── db/
│   │   └── dashboard.ts          # Supabase CRUD 함수
│   └── parsers/
│       ├── csvParser.ts          # PapaParse 래퍼
│       └── excelParser.ts        # xlsx 래퍼
└── types/
    └── dashboard.ts              # 타입 정의
```

### 11.2 Implementation Order

1. [ ] **Module 1**: 타입 정의 + Supabase DB 스키마 생성 + Seed 데이터
2. [ ] **Module 2**: 대시보드 레이아웃 + CourseSelector + SessionTabs
3. [ ] **Module 3**: SummaryCards + QuantitativeSection (정량 지표)
4. [ ] **Module 4**: /api/analyze + QualitativeSection + CategoryChart
5. [ ] **Module 5**: 업로드 페이지 (FileUploader + ColumnMapper + 저장)
6. [ ] **Module 6**: 에러 핸들링 + 빈 상태 + 반응형 스타일 마무리

### 11.3 Session Guide

#### Module Map

| Module | Scope Key | Description | Estimated Turns |
|--------|-----------|-------------|:---------------:|
| 타입 + DB | `module-1` | 타입 정의, Supabase 테이블 생성, Seed 데이터 | 10-15 |
| 대시보드 레이아웃 | `module-2` | CourseSelector, SessionTabs, URL 라우팅 | 15-20 |
| 정량 지표 | `module-3` | SummaryCards, QuantitativeSection, Progress Bar | 15-20 |
| AI 인사이트 | `module-4` | /api/analyze, QualitativeSection, CategoryChart | 20-25 |
| 업로드 기능 | `module-5` | FileUploader, ColumnMapper, 저장 로직 | 25-30 |
| 마무리 | `module-6` | 에러 핸들링, 빈 상태, 반응형 | 10-15 |

#### Recommended Session Plan

| Session | Phase | Scope | Turns |
|---------|-------|-------|:-----:|
| Session 1 (현재) | Plan + Design | 전체 | 완료 |
| Session 2 | Do | `--scope module-1,module-2` | 30-40 |
| Session 3 | Do | `--scope module-3,module-4` | 40-50 |
| Session 4 | Do | `--scope module-5,module-6` | 35-45 |
| Session 5 | Check + Report | 전체 | 30-40 |

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 0.1 | 2026-04-22 | Initial draft (Checkpoint 3: Option C 선택) | kkeychoi@gmail.com |
