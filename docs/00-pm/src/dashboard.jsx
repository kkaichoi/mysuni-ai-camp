// ============================================================
// Dashboard page — sections A (summary), B (quant), C (qual)
// ============================================================
const { useState: useStateD, useMemo: useMemoD } = React;

function SessionTabs({ sessions, activeId, onChange }) {
  return (
    <div className="session-tabs">
      {sessions.map(s => (
        <button key={s.id}
          className={`session-tab ${s.id === activeId ? 'session-tab--active' : ''}`}
          onClick={() => onChange(s.id)}>
          <span className="session-tab__label">{s.label} · {s.dateFull.split(' – ')[0].slice(0, 7)}</span>
          <span className="session-tab__date">{s.dateFull} · 응답 {s.responseCount}</span>
        </button>
      ))}
      <div style={{ flex: 1, borderBottom: '1px solid transparent' }} />
      <button className="btn btn--sm btn--ghost" style={{ margin: '8px 0 8px 8px' }} disabled
              title="v2 기능 · 다음 릴리즈">
        + 차수 비교
      </button>
    </div>
  );
}

function SummaryCards({ session }) {
  const cards = [
    { label: '참여 인원', icon: 'person', value: session.participants, unit: '명',
      delta: { dir: 'up', n: 2 }, sub: '전 차수 대비' },
    { label: '참여 멤버사', icon: 'company', value: session.memberCompanies, unit: '개사',
      delta: { dir: 'up', n: 1 }, sub: '신규 1개사 포함' },
    { label: '응답 수', icon: 'chat', value: session.responseCount, unit: '건',
      delta: { dir: 'neutral', n: 0 }, sub: '유효 응답 기준' },
    { label: '응답률', icon: 'check', value: session.responseRate.toFixed(1), unit: '%',
      delta: { dir: 'up', n: 3.3 }, sub: '전 차수 대비' },
  ];
  return (
    <div className="summary-grid">
      {cards.map(c => (
        <div key={c.label} className="summary-card">
          <div className="summary-card__label">
            <Icon name={c.icon} /> {c.label}
          </div>
          <div>
            <span className="summary-card__value">{c.value}</span>
            <span className="summary-card__unit">{c.unit}</span>
          </div>
          <div className="summary-card__delta">
            <span className={`delta-chip delta-chip--${c.delta.dir === 'up' ? 'up' : c.delta.dir === 'down' ? 'down' : 'neutral'}`}>
              {c.delta.dir === 'up' ? '▲' : c.delta.dir === 'down' ? '▼' : '—'} {c.delta.n}
            </span>
            <span>{c.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function QuantPanel({ session }) {
  const satPct = (session.overallSatisfaction / 5) * 100;
  const satTier = session.overallSatisfaction >= 4 ? 'good' : session.overallSatisfaction >= 3 ? 'warn' : 'bad';
  const compPct = (session.comprehension / 5) * 100;
  const compTier = session.comprehension >= 4 ? 'good' : 'warn';
  const nps = session.npsScore;
  const { promoter, passive, detractor } = session.npsDist;
  const total = promoter + passive + detractor;

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <div className="panel__title"><span className="dot-indicator" />정량 지표</div>
          <div className="panel__subtitle">5점 척도 · NPS 산식 기반</div>
        </div>
        <button className="btn btn--sm btn--ghost">차수별 추이 <Icon name="arrowRight" style={{width:14,height:14}}/></button>
      </div>

      {/* Overall satisfaction */}
      <div className="metric-row">
        <div className="metric-row__head">
          <div>
            <div className="metric-row__name">전반적 만족도</div>
            <div className="metric-row__aside">응답 {session.responseCount}건 평균</div>
          </div>
          <div className="metric-row__value">
            <span className="metric-row__value-num">{session.overallSatisfaction.toFixed(1)}</span>
            <span className="metric-row__value-max">/5.0</span>
          </div>
        </div>
        <div className="progress">
          <div className={`progress__fill progress__fill--${satTier}`} style={{ width: `${satPct}%` }} />
        </div>
      </div>

      {/* NPS */}
      <div className="metric-row">
        <div className="metric-row__head">
          <div>
            <div className="metric-row__name">추천 의향 (NPS)</div>
            <div className="metric-row__aside">Promoter {promoter} · Passive {passive} · Detractor {detractor}</div>
          </div>
          <div className="metric-row__value">
            <span className="metric-row__value-num" style={{ color: nps >= 50 ? '#048a31' : 'var(--fg-primary)' }}>
              {nps > 0 ? '+' : ''}{nps}
            </span>
            <span className="metric-row__value-max">/100</span>
          </div>
        </div>
        <div className="nps-stack">
          <div className="nps-stack__seg nps-stack__seg--promoter"  style={{ flex: promoter }} />
          <div className="nps-stack__seg nps-stack__seg--passive"   style={{ flex: passive }} />
          <div className="nps-stack__seg nps-stack__seg--detractor" style={{ flex: detractor }} />
        </div>
        <div className="nps-legend">
          <span className="nps-legend__item"><span className="nps-legend__swatch" style={{ background: 'var(--color-green)' }} />추천 (9-10) {Math.round(promoter/total*100)}%</span>
          <span className="nps-legend__item"><span className="nps-legend__swatch" style={{ background: 'var(--color-coolneutral-80)' }} />중립 (7-8) {Math.round(passive/total*100)}%</span>
          <span className="nps-legend__item"><span className="nps-legend__swatch" style={{ background: 'var(--color-red)' }} />비추천 (0-6) {Math.round(detractor/total*100)}%</span>
        </div>
      </div>

      {/* Comprehension */}
      <div className="metric-row">
        <div className="metric-row__head">
          <div>
            <div className="metric-row__name">학습 이해도</div>
            <div className="metric-row__aside">자기 평가 기준</div>
          </div>
          <div className="metric-row__value">
            <span className="metric-row__value-num">{session.comprehension.toFixed(1)}</span>
            <span className="metric-row__value-max">/5.0</span>
          </div>
        </div>
        <div className="progress">
          <div className={`progress__fill progress__fill--${compTier}`} style={{ width: `${compPct}%` }} />
        </div>
      </div>

      {/* Revisit intent */}
      <div className="metric-row">
        <div className="metric-row__head">
          <div>
            <div className="metric-row__name">재수강 의향</div>
            <div className="metric-row__aside">"다음 차수에도 동료에게 권유하겠다"</div>
          </div>
          <div className="metric-row__value">
            <span className="metric-row__value-num">{session.revisitIntent}</span>
            <span className="metric-row__value-max">%</span>
          </div>
        </div>
        <div className="progress">
          <div className="progress__fill progress__fill--good" style={{ width: `${session.revisitIntent}%` }} />
        </div>
      </div>

      {/* Instructors */}
      <div style={{ marginTop: 20 }}>
        <div className="metric-row__name" style={{ marginBottom: 6 }}>강사 만족도</div>
        {session.instructors.map((ins, i) => (
          <div key={i} className="instructor-row">
            <div className="instructor-row__ava" style={{ background: ins.avatarColor }}>
              {ins.name[0]}
            </div>
            <div style={{ minWidth: 120 }}>
              <div className="instructor-row__name">{ins.name}</div>
              <div className="instructor-row__role">{ins.role}</div>
            </div>
            <div className="instructor-row__bar">
              <div className="progress" style={{ height: 6 }}>
                <div className={`progress__fill progress__fill--${ins.score >= 4 ? 'good' : 'warn'}`} style={{ width: `${(ins.score / 5) * 100}%` }} />
              </div>
            </div>
            <div className="instructor-row__score">{ins.score.toFixed(1)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function QualPanel({ session, onCategoryClick }) {
  const maxCount = Math.max(...session.categories.map(c => c.count));

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <div className="panel__title"><span className="dot-indicator" style={{ background: 'var(--color-purple)' }} />정성 인사이트</div>
          <div className="panel__subtitle">AI가 자유 서술 응답에서 추출한 주요 의견</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, font: 'var(--type-caption)', color: 'var(--fg-alternative)' }}>
          <Icon name="sparkle" style={{ width: 14, height: 14, color: 'var(--color-purple)' }} />
          Claude Sonnet · 2분 전 분석
        </div>
      </div>

      {/* AI summary banner */}
      <div className="insight-banner">
        <div className="insight-banner__icon"><Icon name="sparkle" /></div>
        <div>
          <div className="insight-banner__title">AI 요약</div>
          <div className="insight-banner__text">{session.aiSummary}</div>
        </div>
      </div>

      {/* Insight cards */}
      <div>
        {session.insights.map(ins => (
          <div key={ins.id} className={`insight-card insight-card--${ins.sentiment}`}>
            <div className="insight-card__head">
              <span className="insight-card__sentiment-tag">
                {ins.sentiment === 'positive' ? '긍정' : ins.sentiment === 'negative' ? '부정' : '중립'}
              </span>
              <span className="insight-card__count">관련 응답 {ins.count}건</span>
            </div>
            <div className="insight-card__text">{ins.text}</div>
            <div className="insight-card__quote">{ins.quote}</div>
          </div>
        ))}
      </div>

      {/* Category bar chart */}
      <div style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
          <div>
            <div className="panel__title" style={{ font: 'var(--type-h5)' }}>카테고리별 언급 빈도</div>
            <div className="panel__subtitle">카테고리를 클릭하면 원문 응답을 볼 수 있습니다</div>
          </div>
          <div style={{ display: 'flex', gap: 12, font: 'var(--type-caption)', color: 'var(--fg-alternative)' }}>
            <span><span className="nps-legend__swatch" style={{ display: 'inline-block', background: 'var(--color-green)', marginRight: 4 }} />긍정</span>
            <span><span className="nps-legend__swatch" style={{ display: 'inline-block', background: 'var(--color-red)', marginRight: 4 }} />부정</span>
          </div>
        </div>

        <div className="cat-list">
          {session.categories.map(cat => {
            const widthPct = (cat.count / maxCount) * 100;
            const posFlex = cat.positive;
            const negFlex = cat.negative;
            return (
              <div key={cat.id} className="cat-row" onClick={() => onCategoryClick(cat)}>
                <div className="cat-row__name">{cat.name}</div>
                <div className="cat-row__bar" style={{ width: `${widthPct}%`, minWidth: 60 }}>
                  <div className="cat-row__bar-seg cat-row__bar-seg--pos" style={{ flex: posFlex }} />
                  <div className="cat-row__bar-seg cat-row__bar-seg--neg" style={{ flex: negFlex }} />
                </div>
                <div>
                  <span className="cat-row__count">{cat.count}</span>
                  <span className="cat-row__count-sub">건</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Keywords */}
        <div className="keywords">
          {session.keywords.map(k => (
            <span key={k.text} className="kw">{k.text} <span className="kw__n">{k.n}</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardPage({ onBack }) {
  const [activeSessionId, setActiveSessionId] = useStateD(SESSIONS[SESSIONS.length - 1].id);
  const [modalCat, setModalCat] = useStateD(null);

  const session = useMemoD(
    () => SESSIONS.find(s => s.id === activeSessionId),
    [activeSessionId]
  );

  return (
    <div className="page fade-in" key={session.id}>
      <div className="dash-header">
        <div className="dash-header__top">
          <div>
            <div className="dash-header__eyebrow">
              <Icon name="book" style={{ width: 14, height: 14 }} />
              {COURSE.tag}
            </div>
            <h1 className="dash-header__title">{COURSE.name}</h1>
            <div className="dash-header__meta">
              <span><Icon name="calendar" />{session.dateFull}</span>
              <span><Icon name="person" />참여 {session.participants}명</span>
              <span><Icon name="company" />멤버사 {session.memberCompanies}개사</span>
              <span style={{ color: 'var(--fg-alternative)' }}>· {session.venue}</span>
            </div>
          </div>
          <div className="dash-header__actions">
            <button className="btn btn--ghost"><Icon name="download" style={{width:14,height:14}} />리포트 내보내기</button>
            <button className="btn btn--ghost"><Icon name="upload" style={{width:14,height:14}} />데이터 수정</button>
          </div>
        </div>
        <SessionTabs sessions={SESSIONS} activeId={activeSessionId} onChange={setActiveSessionId} />
      </div>

      <SummaryCards session={session} key={'sc-'+session.id} />

      <div className="dash-grid">
        <QuantPanel session={session} />
        <QualPanel session={session} onCategoryClick={(c) => setModalCat(c)} />
      </div>

      {modalCat && (
        <Modal
          title={`"${modalCat.name}" 원문 응답`}
          subtitle={`${session.label} · ${session.dateFull.split(' – ')[0]}`}
          onClose={() => setModalCat(null)}
        >
          <div className="modal__stat-row">
            <div className="modal__stat">
              <div className="modal__stat-label">총 언급</div>
              <div className="modal__stat-value">{modalCat.count}건</div>
            </div>
            <div className="modal__stat">
              <div className="modal__stat-label">긍정</div>
              <div className="modal__stat-value" style={{ color: '#048a31' }}>{modalCat.positive}건</div>
            </div>
            <div className="modal__stat">
              <div className="modal__stat-label">부정</div>
              <div className="modal__stat-value" style={{ color: '#c73131' }}>{modalCat.negative}건</div>
            </div>
            <div className="modal__stat" style={{ marginLeft: 'auto', alignItems: 'flex-end' }}>
              <div className="modal__stat-label">긍정 비율</div>
              <div className="modal__stat-value">{Math.round(modalCat.positive / modalCat.count * 100)}%</div>
            </div>
          </div>
          {(session.responses[modalCat.id] || []).map((r, i) => (
            <div key={i} className={`response-item response-item--${r.sentiment === 'positive' ? 'pos' : 'neg'}`}>
              <div className="response-item__meta">
                <span className="response-item__sentiment">
                  {r.sentiment === 'positive' ? '긍정' : '부정'}
                </span>
                <span>{r.author}</span>
                <span>·</span>
                <span>{r.company}</span>
              </div>
              <div className="response-item__text">{r.text}</div>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}

Object.assign(window, { DashboardPage });
