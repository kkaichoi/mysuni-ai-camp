# course-result-dashboard Planning Document

> **Summary**: mySUNI 오프라인 교육 과정 결과 대시보드 — 과정별·차수별 서베이 결과를 한 화면에서 시각화
>
> **Project**: mysuni-ai-camp
> **Version**: 0.1.0
> **Author**: kkeychoi@gmail.com
> **Date**: 2026-04-22
> **Status**: Approved
> **PRD**: [course-result-dashboard.prd.md](../../00-pm/course-result-dashboard.prd.md)

---

## Executive Summary

| Perspective | Content |
|-------------|---------|
| **Problem** | 오프라인 교육 과정 종료 후 정량·정성 서베이 결과가 파편화되어 있어, 담당자가 성과를 한눈에 파악하고 공유하기 어렵다 |
| **Solution** | 과정별·차수별 탭 대시보드를 통해 참여 현황, 정량 지표(만족도·추천도·강사 만족도), 정성 인사이트(키워드·카테고리)를 단일 화면에서 제공 |
| **Function/UX Effect** | CSV/Excel 업로드로 데이터 입력 → AI 인사이트 자동 추출 → 시각화 차트로 즉시 공유 가능한 리포트 |
| **Core Value** | 교육 성과를 데이터 기반으로 시각화하여 다음 과정 기획 및 이해관계자 보고 시간을 30분 이내로 단축 |

---

## Context Anchor

| Key | Value |
|-----|-------|
| **WHY** | 교육 효과를 체계적으로 측정·공유하여 지속 개선 루프를 만들기 위함 |
| **WHO** | 교육 담당자(주 사용자), 멤버사 HR 관계자(리포트 수신자) |
| **RISK** | CSV 컬럼 형식 불일치, Claude API 응답 지연, 정성 응답 개인정보 처리 |
| **SUCCESS** | 과정 종료 후 30분 이내 공유 가능한 결과 리포트 완성; AI 인사이트 80% 유용성; 데이터 업로드 성공률 95% |
| **SCOPE** | MVP: 데이터 입력→분석→시각화 (출력/공유/비교/Google Forms 연동은 v2) |

---

## 1. Overview

### 1.1 Purpose

오프라인 교육 과정 담당자가 서베이 결과를 CSV/Excel로 업로드하면 자동으로 파싱·저장하고, 과정별·차수별로 정량 지표와 AI 생성 정성 인사이트를 대시보드에서 즉시 확인할 수 있게 한다.

### 1.2 Background

mySUNI AI Camp 프로젝트의 일환으로, 기존에 수작업으로 처리하던 교육 성과 리포팅을 자동화한다. 참조 데이터(reference/ 폴더의 Excel 파일)에 실제 서베이 데이터 형식이 존재한다.

### 1.3 Related Documents

- PRD: [course-result-dashboard.prd.md](../../00-pm/course-result-dashboard.prd.md)
- Reference Data: `reference/일.주.기 - 테스트.xlsx`, `reference/보고서 메세지 결과.xlsx`

---

## 2. Scope

### 2.1 In Scope (MVP v1)

- [x] 과정 선택 드롭다운 + 차수별 탭 UI (URL 쿼리스트링 반영)
- [x] Summary Cards: 참여 인원, 멤버사 수, 응답 수, 응답률
- [x] 정량 지표: 전반적 만족도, NPS, 강사 만족도 (Progress Bar + 색상 코딩)
- [x] 정성 인사이트: Claude API로 주요 인사이트 3~5개 카드
- [x] 카테고리 Bar Chart (빈도 상위 5개, 긍/부정 색상 구분)
- [x] CSV/Excel 업로드 + 컬럼 매핑 + Supabase 저장
- [x] Supabase DB 스키마 (Course, Session, SurveyResult 테이블)

### 2.2 Out of Scope (v2)

- 차수 비교 모드 (나란히 보기)
- PDF/이미지 출력
- Google Forms / Typeform 웹훅 연동
- 카테고리 원문 드릴다운 모달 (Should Have로 구현 여력에 따라 추가)

---

## 3. Requirements

### 3.1 Functional Requirements

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-01 | 과정 드롭다운 + 차수 탭 전환, URL 쿼리스트링 반영 | High | Pending |
| FR-02 | Summary Cards 4개 (참여 인원·멤버사·응답 수·응답률) | High | Pending |
| FR-03 | 정량 지표 Progress Bar: 만족도(5점), NPS(-100~+100), 강사 만족도(5점) | High | Pending |
| FR-04 | Claude API 연동 정성 인사이트 3~5개 카드 (로딩 스피너 포함) | High | Pending |
| FR-05 | 카테고리 빈도 Bar Chart (Recharts, 긍/부정 색상) | High | Pending |
| FR-06 | CSV/Excel 업로드 (PapaParse/xlsx), 컬럼 수동 매핑 UI | High | Pending |
| FR-07 | Supabase CRUD: Course, Session, SurveyResult | High | Pending |
| FR-08 | 강사별 만족도 개별 표시 (복수 강사 지원) | Medium | Pending |
| FR-09 | 카테고리 클릭 시 원문 응답 모달 | Medium | Pending |
| FR-10 | 차수별 추이 라인 차트 | Medium | Pending |

### 3.2 Non-Functional Requirements

| Category | Criteria | Measurement Method |
|----------|----------|-------------------|
| Performance | 대시보드 초기 로딩 3초 이내 (정성 분석 제외) | Lighthouse / 브라우저 DevTools |
| Claude API | 응답 5초 이내, 로딩 스피너 표시 | Network Tab 측정 |
| Security | 서베이 원문 접근은 인증된 담당자만 가능 | Supabase RLS |
| Responsive | 데스크톱 1440px 기준, 태블릿 768px 대응 | 브라우저 반응형 테스트 |
| Browser | Chrome, Edge 최신 버전 지원 | 수동 테스트 |

---

## 4. Success Criteria

### 4.1 Definition of Done

- [ ] FR-01~FR-07 모두 구현 완료
- [ ] Supabase 테이블 생성 및 CRUD 동작 확인
- [ ] Claude API 인사이트 추출 동작 확인
- [ ] CSV/Excel 업로드 성공률 95% 이상
- [ ] 빌드 성공 (`npm run build` 오류 없음)
- [ ] TypeScript 타입 오류 없음

### 4.2 Quality Criteria

- [ ] ESLint 오류 없음
- [ ] 반응형 레이아웃 (1440px, 768px) 확인
- [ ] 로딩/에러/빈 상태 UI 처리

---

## 5. Risks and Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| CSV 컬럼 형식 불일치 | High | High | 수동 컬럼 매핑 UI 제공 |
| Claude API 응답 지연/오류 | Medium | Medium | Supabase 캐싱, 재시도 로직, 오류 UI |
| 정성 응답 개인정보 | High | Medium | Supabase RLS, 원문 접근 권한 통제 |
| 한국어 카테고리 분류 정확도 | Medium | Medium | 사전 정의 카테고리 + LLM 보조 |

---

## 6. Impact Analysis

### 6.1 Changed Resources

| Resource | Type | Change Description |
|----------|------|--------------------|
| Supabase DB | DB Schema | courses, sessions, survey_results, qualitative_responses 테이블 신규 생성 |
| src/app 라우트 | Next.js App Router | /dashboard, /upload 페이지 신규 추가 |
| Claude API | External API | 정성 분석용 API Route 신규 추가 |

### 6.2 Current Consumers

| Resource | Operation | Code Path | Impact |
|----------|-----------|-----------|--------|
| src/app/page.tsx | READ | 홈 페이지 | None — 독립적 추가 |
| src/lib/supabase/* | READ | 기존 Supabase 클라이언트 | None — 재사용 |

### 6.3 Verification

- [ ] 기존 Supabase 설정과 신규 테이블 충돌 없음
- [ ] 기존 src/app/page.tsx 영향 없음

---

## 7. Architecture Considerations

### 7.1 Project Level Selection

| Level | Characteristics | Selected |
|-------|-----------------|:--------:|
| **Starter** | 간단한 구조 | ☐ |
| **Dynamic** | Feature-based, Supabase 연동 | ☑ |
| **Enterprise** | 엄격한 레이어 분리 | ☐ |

→ **Dynamic** 선택: Supabase + Claude API + 기능별 폴더 구조

### 7.2 Key Architectural Decisions

| Decision | Selected | Rationale |
|----------|----------|-----------|
| Framework | Next.js 16.2.4 (App Router) | 기존 프로젝트 |
| State Management | React useState/Context | 단순 클라이언트 상태 |
| Chart Library | Recharts | PRD 명시, React 친화적 |
| File Parsing | PapaParse (CSV) + xlsx (Excel) | 오픈소스, 무료 |
| AI Analysis | Claude API (claude-sonnet-4-6) | 한국어 우수 |
| Styling | Tailwind CSS v4 | 기존 프로젝트 |
| Backend | Supabase | 기존 인프라 재사용 |

---

## 8. Convention Prerequisites

### 8.1 Existing Project Conventions

- [x] `CLAUDE.md` 존재 (AGENTS.md 참조)
- [x] TypeScript 설정 (`tsconfig.json`)
- [x] ESLint 설정 (`eslint.config.mjs`)
- [x] Tailwind CSS v4 (`postcss.config.mjs`)
- [x] Supabase 클라이언트 (`src/lib/supabase/`)

### 8.2 Environment Variables Needed

| Variable | Purpose | Scope | To Be Created |
|----------|---------|-------|:-------------:|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase URL | Client | ☐ (확인 필요) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key | Client | ☐ (확인 필요) |
| `ANTHROPIC_API_KEY` | Claude API | Server | ☑ |

---

## 9. Next Steps

1. [x] Plan 문서 작성 완료
2. [ ] Design 문서 작성 (`course-result-dashboard.design.md`)
3. [ ] Supabase 테이블 생성
4. [ ] 구현 시작

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 0.1 | 2026-04-22 | Initial draft (PRD 기반 빠른 생성) | kkeychoi@gmail.com |
