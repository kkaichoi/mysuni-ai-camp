// ============================================================
// Sample data for "일을 주도하는 기술" course
// Three sessions, full survey results per session
// ============================================================

const COURSE = {
  id: 'lead-work',
  name: '일을 주도하는 기술',
  tag: '리더십 · 셀프 리더십',
  description: '수동적 업무 수행에서 벗어나, 문제를 정의하고 의사결정을 주도하는 실무자의 태도와 방법을 학습하는 오프라인 워크숍',
};

const SESSIONS = [
  {
    id: 's1', label: '1차', date: '2025-11', dateFull: '2025.11.04 – 11.05',
    participants: 28, memberCompanies: 6, responseCount: 26, responseRate: 92.9,
    venue: 'SK 서린빌딩 WE-SPACE 4F',
    instructors: [
      { name: '김현수', role: '메인 퍼실리테이터', score: 4.5, avatarColor: '#0066FF' },
      { name: '박정연', role: '서브 퍼실리테이터', score: 4.3, avatarColor: '#9747FF' },
    ],
    overallSatisfaction: 4.2,
    npsScore: 58,
    npsDist: { promoter: 16, passive: 7, detractor: 3 },
    comprehension: 4.1,
    revisitIntent: 82,
  },
  {
    id: 's2', label: '2차', date: '2026-01', dateFull: '2026.01.20 – 01.21',
    participants: 32, memberCompanies: 7, responseCount: 30, responseRate: 93.8,
    venue: 'SK 서린빌딩 WE-SPACE 4F',
    instructors: [
      { name: '김현수', role: '메인 퍼실리테이터', score: 4.6, avatarColor: '#0066FF' },
      { name: '박정연', role: '서브 퍼실리테이터', score: 4.5, avatarColor: '#9747FF' },
    ],
    overallSatisfaction: 4.4,
    npsScore: 67,
    npsDist: { promoter: 21, passive: 7, detractor: 2 },
    comprehension: 4.3,
    revisitIntent: 87,
  },
  {
    id: 's3', label: '3차', date: '2026-04', dateFull: '2026.04.07 – 04.08',
    participants: 34, memberCompanies: 8, responseCount: 33, responseRate: 97.1,
    venue: 'SK 서린빌딩 WE-SPACE 4F',
    instructors: [
      { name: '김현수', role: '메인 퍼실리테이터', score: 4.7, avatarColor: '#0066FF' },
      { name: '이도현', role: '케이스 스터디 리드', score: 4.5, avatarColor: '#00BF40' },
    ],
    overallSatisfaction: 4.6,
    npsScore: 76,
    npsDist: { promoter: 26, passive: 6, detractor: 1 },
    comprehension: 4.4,
    revisitIntent: 91,
    aiSummary: '전반적으로 "현업에 바로 적용 가능하다"는 반응이 지배적입니다. 특히 케이스 스터디 세션과 강사의 실무 경험 공유가 긍정 평가를 견인했고, 이론 강의 분량은 추가 조정 여지가 있습니다.',
    insights: [
      { id: 'i1', sentiment: 'positive', text: '케이스 스터디 중심의 진행 방식이 실무 전이성을 높였다는 응답이 12건 언급되었습니다.', quote: '"실제 우리 팀에서 벌어지는 상황 그대로라 오후 내내 머리에 남았습니다."', count: 12 },
      { id: 'i2', sentiment: 'positive', text: '강사의 실제 프로젝트 경험 공유가 이론을 현업 맥락으로 연결하는 데 결정적이었습니다.', quote: '"교과서 같은 이야기가 아니라 실무에서 막히는 지점을 짚어줘서 좋았어요."', count: 9 },
      { id: 'i3', sentiment: 'negative', text: '1일차 오전 이론 강의 분량이 많아 후반부 집중도가 떨어진다는 지적이 있었습니다.', quote: '"이론은 사전 자료로 받고 워크숍에 더 시간을 썼으면 좋겠습니다."', count: 7 },
      { id: 'i4', sentiment: 'positive', text: '조별 회고 시간에 다른 멤버사 사례를 듣는 기회가 가장 큰 학습이었다는 반응이 있었습니다.', quote: '"다른 회사가 같은 고민을 하고 있다는 걸 안 것만으로 큰 수확이었습니다."', count: 6 },
      { id: 'i5', sentiment: 'neutral',  text: '사전 과제 분량에 대한 반응이 엇갈립니다 — 충분히 준비되었다는 의견과 부담스러웠다는 의견이 병존합니다.', quote: '"사전 과제 덕분에 첫날부터 흐름을 탔다 vs 업무 중 끝내기 빠듯했다."', count: 5 },
    ],
    categories: [
      { id: 'content', name: '교육 내용', count: 38, positive: 32, negative: 6 },
      { id: 'instructor', name: '강사', count: 29, positive: 27, negative: 2 },
      { id: 'curriculum', name: '커리큘럼', count: 22, positive: 14, negative: 8 },
      { id: 'operation', name: '운영', count: 18, positive: 16, negative: 2 },
      { id: 'environment', name: '교육 환경', count: 11, positive: 8, negative: 3 },
    ],
    keywords: [
      { text: '실무 적용', n: 18 }, { text: '케이스 스터디', n: 14 }, { text: '강사 경험', n: 12 },
      { text: '조별 토론', n: 10 }, { text: '현업 맥락', n: 9 }, { text: '이론 분량', n: 7 },
      { text: '사전 과제', n: 7 }, { text: '의사결정', n: 6 }, { text: '피드백', n: 6 },
      { text: '워크시트', n: 5 }, { text: '시간 배분', n: 5 }, { text: '회고', n: 4 },
    ],
    responses: {
      content: [
        { sentiment: 'positive', author: '응답자 #07', company: 'SK텔레콤',
          text: '케이스가 제가 지금 맡고 있는 프로젝트와 거의 비슷해서, 토론하면서 막혔던 지점의 실마리를 찾았습니다. 이런 형식이면 다음 차수에도 꼭 참여하고 싶어요.' },
        { sentiment: 'positive', author: '응답자 #14', company: 'SK이노베이션',
          text: '"일을 주도한다"는 개념이 추상적이었는데, 상황별 의사결정 프레임으로 풀어주셔서 훨씬 구체화되었습니다.' },
        { sentiment: 'positive', author: '응답자 #22', company: 'SK하이닉스',
          text: '각 모듈마다 바로 적용할 수 있는 워크시트가 있어서 돌아가서 팀에 공유할 수 있을 것 같아요.' },
        { sentiment: 'negative', author: '응답자 #03', company: 'SK네트웍스',
          text: '내용이 대체로 좋았지만, 중간에 일반론적인 강의 구간이 조금 길게 느껴졌습니다. 실습 비중이 더 높았으면 합니다.' },
        { sentiment: 'positive', author: '응답자 #29', company: 'SK바이오팜',
          text: '이론 - 케이스 - 적용의 3단 흐름이 깔끔해서 2일 일정이 지치지 않았어요.' },
      ],
      instructor: [
        { sentiment: 'positive', author: '응답자 #11', company: 'SK텔레콤',
          text: '김현수 강사님이 실제 프로젝트에서 실패한 사례까지 공유해주신 부분이 가장 인상적이었습니다. 매뉴얼로는 나올 수 없는 이야기였어요.' },
        { sentiment: 'positive', author: '응답자 #19', company: 'SK하이닉스',
          text: '질문에 대한 답변이 그냥 원론적이지 않고, 질문자의 상황을 파고들어서 해주셔서 받아적을 게 많았습니다.' },
        { sentiment: 'positive', author: '응답자 #25', company: 'SK온',
          text: '이도현 강사님의 케이스 스터디 진행이 매끄러웠어요. 조마다 돌아다니면서 톤을 맞춰주신 게 컸습니다.' },
        { sentiment: 'negative', author: '응답자 #06', company: 'SK네트웍스',
          text: '메인 강사님 에너지는 좋았지만, 후반부에는 특정 조에 피드백 시간이 몰려서 아쉬웠습니다.' },
      ],
      curriculum: [
        { sentiment: 'negative', author: '응답자 #02', company: 'SK이노베이션',
          text: '1일차 오전이 이론 위주라 컨디션 조절이 쉽지 않았습니다. 핵심 이론을 사전 자료로 빼고 워크숍에 시간을 더 쓰면 좋겠어요.' },
        { sentiment: 'negative', author: '응답자 #17', company: 'SK텔레콤',
          text: '모듈 간 연결 흐름은 좋았는데, 2일차 마지막 회고 시간이 30분 남짓이라 정리가 아쉬웠습니다.' },
        { sentiment: 'positive', author: '응답자 #21', company: 'SK바이오팜',
          text: '사전 과제 → 현장 케이스 → 실행 계획 순서가 논리적이어서 흐름을 잘 따라갔습니다.' },
      ],
      operation: [
        { sentiment: 'positive', author: '응답자 #08', company: 'SK하이닉스',
          text: '시간 운영이 정확했고, 쉬는 시간 안내도 섬세했습니다. 운영 스태프 응대도 친절했어요.' },
        { sentiment: 'positive', author: '응답자 #15', company: 'SK온',
          text: '사전 알림, 당일 안내, 사후 자료 제공까지 과정이 매끄러웠습니다.' },
        { sentiment: 'negative', author: '응답자 #28', company: 'SK네트웍스',
          text: '1일차 점심 주문 변경 절차가 조금 혼란스러웠습니다.' },
      ],
      environment: [
        { sentiment: 'positive', author: '응답자 #10', company: 'SK텔레콤',
          text: 'WE-SPACE가 조별 토론하기에 동선이 좋았고, 화이트보드 활용도 편했습니다.' },
        { sentiment: 'negative', author: '응답자 #04', company: 'SK이노베이션',
          text: '오후에 에어컨이 강해서 조금 추웠습니다. 실내 온도 관리가 있었으면 합니다.' },
        { sentiment: 'positive', author: '응답자 #31', company: 'SK바이오팜',
          text: '조별 테이블 간격이 적당해서 다른 조 소리에 방해받지 않았어요.' },
      ],
    },
  },
];

// Backfill insights / categories / keywords / responses for sessions 1, 2
// (same structure, slightly different numbers so tab-switching is meaningful)
SESSIONS[0].aiSummary = '첫 차수로, 강사·내용 만족도는 높으나 "1일차 분량 과다"와 "사전 안내 부족" 의견이 동시에 나왔습니다. 커리큘럼 배분 조정이 다음 차수의 핵심 개선 포인트입니다.';
SESSIONS[0].insights = [
  { id: 'i1', sentiment: 'positive', text: '강사의 실무 경험 공유가 전반적 몰입도를 크게 끌어올렸습니다.', quote: '"사례 기반 설명이라 바로 메모해서 팀에 공유하고 싶은 내용이 많았어요."', count: 9 },
  { id: 'i2', sentiment: 'negative', text: '1일차 오전 이론 분량이 많아 집중도가 떨어진다는 지적이 반복 언급되었습니다.', quote: '"첫날 오전에 이론이 몰려 있어 오후에 에너지 회복이 쉽지 않았습니다."', count: 8 },
  { id: 'i3', sentiment: 'negative', text: '사전 안내 자료와 당일 내용 간 격차가 있어 사전 준비 기준이 모호하다는 의견이 있습니다.', quote: '"사전 과제가 무엇을 얼마나 준비해야 하는지 기준이 애매했습니다."', count: 6 },
  { id: 'i4', sentiment: 'positive', text: '조별 구성 다양성(직무·연차 믹스)이 토론 품질에 기여했다는 응답이 있었습니다.', quote: '"직무가 다른 분들과 한 조가 되어 관점이 크게 넓어졌습니다."', count: 5 },
];
SESSIONS[0].categories = [
  { id: 'content', name: '교육 내용', count: 28, positive: 21, negative: 7 },
  { id: 'instructor', name: '강사', count: 22, positive: 20, negative: 2 },
  { id: 'curriculum', name: '커리큘럼', count: 19, positive: 8, negative: 11 },
  { id: 'operation', name: '운영', count: 12, positive: 8, negative: 4 },
  { id: 'environment', name: '교육 환경', count: 7, positive: 5, negative: 2 },
];
SESSIONS[0].keywords = [
  { text: '실무 사례', n: 12 }, { text: '이론 분량', n: 10 }, { text: '사전 안내', n: 8 },
  { text: '조별 구성', n: 7 }, { text: '강사 경험', n: 7 }, { text: '시간 배분', n: 6 },
  { text: '워크시트', n: 5 }, { text: '의사결정', n: 5 }, { text: '토론', n: 4 },
  { text: '회고', n: 4 }, { text: '점심', n: 3 },
];
SESSIONS[0].responses = SESSIONS[2].responses; // reuse structure

SESSIONS[1].aiSummary = '1차 대비 커리큘럼 분량 조정으로 만족도가 상승했고, 강사 평가도 안정적으로 개선되었습니다. 단, 일부 응답자는 여전히 "실습 → 이론 복귀" 전환이 급하다는 의견을 남겼습니다.';
SESSIONS[1].insights = [
  { id: 'i1', sentiment: 'positive', text: '1차 피드백 반영으로 이론 분량이 줄면서 오후 몰입도가 개선되었습니다.', quote: '"지난 회차 후기를 본 동료가 더 가볍게 들을 수 있을 거라 했는데 실제로도 그랬어요."', count: 11 },
  { id: 'i2', sentiment: 'positive', text: '케이스 다양성이 늘어 본인 업무와 가까운 사례를 최소 하나 이상 다뤘다는 응답이 많습니다.', quote: '"제조 현장 사례가 포함되어서 본인 상황과 연결해볼 수 있었습니다."', count: 9 },
  { id: 'i3', sentiment: 'neutral',  text: '실습과 이론의 전환 속도가 사람마다 호불호가 갈립니다.', quote: '"실습 몰입한 상태에서 이론으로 바로 가니 약간 덜컹거렸습니다."', count: 6 },
  { id: 'i4', sentiment: 'negative', text: '조별 발표 시간 총량이 부족해 일부 조의 결과물이 충분히 공유되지 못했다는 의견이 있습니다.', quote: '"조별 발표를 다 듣고 싶었는데 시간이 타이트했어요."', count: 5 },
];
SESSIONS[1].categories = [
  { id: 'content', name: '교육 내용', count: 33, positive: 27, negative: 6 },
  { id: 'instructor', name: '강사', count: 26, positive: 24, negative: 2 },
  { id: 'curriculum', name: '커리큘럼', count: 20, positive: 13, negative: 7 },
  { id: 'operation', name: '운영', count: 15, positive: 13, negative: 2 },
  { id: 'environment', name: '교육 환경', count: 9, positive: 7, negative: 2 },
];
SESSIONS[1].keywords = [
  { text: '실무 적용', n: 15 }, { text: '케이스 다양성', n: 11 }, { text: '강사 피드백', n: 10 },
  { text: '이론 분량', n: 5 }, { text: '발표 시간', n: 5 }, { text: '조별 토론', n: 8 },
  { text: '의사결정 프레임', n: 7 }, { text: '현업 연결', n: 6 }, { text: '워크시트', n: 5 },
  { text: '제조 사례', n: 4 }, { text: '회고', n: 4 },
];
SESSIONS[1].responses = SESSIONS[2].responses;

// ---- course list (dashboard landing) ----
const COURSE_LIST = [
  {
    id: 'lead-work', name: '일을 주도하는 기술', tag: '리더십',
    sessions: 3, lastDate: '2026.04', latestSessionLabel: '3차',
    participants: 94, satisfaction: 4.6, nps: 76,
    status: 'done', responseRate: 94.6, updated: '3일 전',
  },
  {
    id: 'ai-for-leaders', name: 'AI 시대의 리더십', tag: 'AI · 리더십',
    sessions: 2, lastDate: '2026.03', latestSessionLabel: '2차',
    participants: 48, satisfaction: 4.5, nps: 72,
    status: 'done', responseRate: 91.7, updated: '1주 전',
  },
  {
    id: 'data-basics', name: '데이터로 말하는 기획', tag: '데이터 · 기획',
    sessions: 4, lastDate: '2026.04', latestSessionLabel: '4차',
    participants: 112, satisfaction: 4.3, nps: 61,
    status: 'live', responseRate: 68.2, updated: '오늘',
  },
  {
    id: 'design-thinking', name: '문제정의를 위한 디자인씽킹', tag: '문제 해결',
    sessions: 2, lastDate: '2026.02', latestSessionLabel: '2차',
    participants: 56, satisfaction: 4.4, nps: 65,
    status: 'done', responseRate: 92.8, updated: '2주 전',
  },
  {
    id: 'negotiation', name: '실전 협상 스킬', tag: '커뮤니케이션',
    sessions: 1, lastDate: '2026.04', latestSessionLabel: '1차',
    participants: 24, satisfaction: 4.2, nps: 50,
    status: 'done', responseRate: 95.8, updated: '5일 전',
  },
  {
    id: 'okr', name: 'OKR 실행 워크숍', tag: '성과 관리',
    sessions: 3, lastDate: '2026.03', latestSessionLabel: '3차',
    participants: 78, satisfaction: 4.1, nps: 44,
    status: 'done', responseRate: 89.7, updated: '3주 전',
  },
  {
    id: 'facilitation', name: '퍼실리테이션 기초', tag: '회의 운영',
    sessions: 2, lastDate: '2026.05', latestSessionLabel: '2차',
    participants: 36, satisfaction: null, nps: null,
    status: 'pending', responseRate: null, updated: '예정',
  },
];

Object.assign(window, { COURSE, SESSIONS, COURSE_LIST });
