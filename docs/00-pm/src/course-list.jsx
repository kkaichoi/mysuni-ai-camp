// ============================================================
// Course List page — landing view
// ============================================================
const { useState: useStateCL } = React;

function CourseListPage({ onOpenCourse }) {
  const [filter, setFilter] = useStateCL('all');
  const filters = [
    { k: 'all', label: '전체', n: COURSE_LIST.length },
    { k: 'done', label: '완료', n: COURSE_LIST.filter(c => c.status === 'done').length },
    { k: 'live', label: '진행 중', n: COURSE_LIST.filter(c => c.status === 'live').length },
    { k: 'pending', label: '예정', n: COURSE_LIST.filter(c => c.status === 'pending').length },
  ];
  const rows = filter === 'all' ? COURSE_LIST : COURSE_LIST.filter(c => c.status === filter);

  return (
    <div className="page fade-in">
      <div className="page__header">
        <div>
          <h1 className="page__title">과정 결과</h1>
          <p className="page__subtitle">종료된 오프라인 교육 과정의 서베이 결과와 인사이트를 확인합니다.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn--ghost"><Icon name="download" /> 내보내기</button>
          <button className="btn btn--primary"><Icon name="upload" /> 데이터 업로드</button>
        </div>
      </div>

      <div className="list-toolbar">
        {filters.map(f => (
          <button key={f.k}
            className={`chip ${filter === f.k ? 'chip--active' : ''}`}
            onClick={() => setFilter(f.k)}>
            {f.label} <span className="chip__count">{f.n}</span>
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button className="chip"><Icon name="filter" style={{ width: 14, height: 14 }} /> 기간</button>
        <button className="chip">정렬 : 최근 종료순 <Icon name="chevronDown" style={{ width: 14, height: 14 }} /></button>
      </div>

      <div className="course-table">
        <div className="course-table__header">
          <div>과정명</div>
          <div>최근 차수</div>
          <div>참여 인원</div>
          <div>만족도</div>
          <div>NPS</div>
          <div>상태</div>
          <div />
        </div>
        {rows.map(c => (
          <div key={c.id} className="course-row"
               onClick={() => c.status !== 'pending' && onOpenCourse(c.id)}
               style={{ cursor: c.status === 'pending' ? 'not-allowed' : 'pointer', opacity: c.status === 'pending' ? 0.55 : 1 }}>
            <div className="course-row__title">
              <div className="course-row__name">{c.name}</div>
              <div className="course-row__tag">{c.tag} · 총 {c.sessions}차 진행</div>
            </div>
            <div>
              <div style={{ font: '600 14px/1.3 var(--font-sans)', color: 'var(--fg-primary)' }}>
                {c.latestSessionLabel}
              </div>
              <div className="course-row__metric-sub">{c.lastDate}</div>
            </div>
            <div>
              <div className="course-row__metric">{c.participants}</div>
              <div className="course-row__metric-sub">응답률 {c.responseRate != null ? c.responseRate + '%' : '—'}</div>
            </div>
            <div>
              {c.satisfaction != null ? (
                <>
                  <div className="course-row__metric">
                    {c.satisfaction.toFixed(1)}
                    <span style={{ font: '500 12px/1 var(--font-sans)', color: 'var(--fg-alternative)', marginLeft: 3 }}>/5</span>
                  </div>
                  <div className="course-row__metric-sub">
                    <span style={{ color: c.satisfaction >= 4 ? '#048a31' : '#c78a1a' }}>●</span> {c.satisfaction >= 4.5 ? '매우 높음' : c.satisfaction >= 4 ? '양호' : '보통'}
                  </div>
                </>
              ) : <div className="course-row__metric-sub">—</div>}
            </div>
            <div>
              {c.nps != null ? (
                <>
                  <div className="course-row__metric">{c.nps > 0 ? '+' : ''}{c.nps}</div>
                  <div className="course-row__metric-sub">{c.nps >= 70 ? '탁월' : c.nps >= 50 ? '우수' : '보통'}</div>
                </>
              ) : <div className="course-row__metric-sub">—</div>}
            </div>
            <div>
              <span className={`status-pill status-pill--${c.status}`}>
                <span className="status-pill__dot" />
                {c.status === 'done' ? `종료 · ${c.updated}` : c.status === 'live' ? `진행 중 · ${c.updated}` : `예정 · ${c.updated}`}
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Icon name="chevronRight" className="ico chevron" style={{ width: 18, height: 18 }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, display: 'flex', gap: 12, alignItems: 'center', color: 'var(--fg-alternative)', font: 'var(--type-caption)' }}>
        <Icon name="info" style={{ width: 14, height: 14 }} />
        총 {rows.length}개 과정 · 마지막 동기화 오늘 09:42
      </div>
    </div>
  );
}

Object.assign(window, { CourseListPage });
