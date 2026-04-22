// ============================================================
// Shared UI helpers: icons, buttons, sidebar, topbar, modal
// ============================================================
const { useState, useEffect, useMemo, useRef } = React;

// Inline icon component — tries local SVG, falls back to Lucide-style path
function Icon({ name, className = 'ico', style }) {
  // Simple path-based icon set (stroke-current) for reliability inside artifacts.
  const paths = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/></>,
    book: <><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H5.5A1.5 1.5 0 0 0 4 19.5v-15Z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H19"/></>,
    doc:  <><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="M10 13h6M10 17h6M10 9h3"/></>,
    chart:<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    upload:<><path d="M12 4v12"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/></>,
    setting:<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></>,
    bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
    sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></>,
    filter: <><path d="M4 5h16l-6 8v5l-4 2v-7z"/></>,
    download: <><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></>,
    close: <><path d="M6 6l12 12M18 6 6 18"/></>,
    chevronRight: <><path d="m9 6 6 6-6 6"/></>,
    chevronLeft:  <><path d="m15 6-6 6 6 6"/></>,
    chevronDown:  <><path d="m6 9 6 6 6-6"/></>,
    arrowUp:      <><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></>,
    arrowDown:    <><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></>,
    arrowRight:   <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    company: <><rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M9 20v-5h6v5"/><path d="M8 9h2M14 9h2M8 13h2M14 13h2"/></>,
    person: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
    check: <><path d="m5 12 5 5 9-11"/></>,
    star: <><path d="m12 3 2.7 6 6.3.6-4.8 4.4 1.5 6.3L12 17l-5.7 3.3L7.8 14 3 9.6 9.3 9z"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7v0.01"/></>,
    wand: <><path d="M15 4V2M15 10V8M8.5 2.5 10 4M20 2.5 18.5 4M3 21l10-10M13 6l5 5-10 10H3v-5z"/></>,
    more: <><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></>,
    dot3: <><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></>,
  };
  const content = paths[name] || paths.doc;
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {content}
    </svg>
  );
}

// -------------------------- Sidebar --------------------------
function Sidebar({ active = 'courses' }) {
  const nav = [
    { key: 'home', label: '홈', icon: 'home' },
    { key: 'courses', label: '과정 결과', icon: 'chart', badge: '7' },
    { key: 'upload', label: '데이터 업로드', icon: 'upload' },
    { key: 'members', label: '멤버사', icon: 'company' },
    { key: 'reports', label: '리포트', icon: 'doc' },
  ];
  const secondary = [
    { key: 'settings', label: '설정', icon: 'setting' },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__brand-mark">m</div>
        <div>
          <div className="sidebar__brand-name">mySUNI</div>
          <div className="sidebar__brand-sub">과정 결과 대시보드</div>
        </div>
      </div>

      <div className="sidebar__section-label">Workspace</div>
      {nav.map(n => (
        <button key={n.key} className={`nav-item ${n.key === active ? 'nav-item--active' : ''}`}>
          <Icon name={n.icon} />
          <span>{n.label}</span>
          {n.badge && <span className="nav-item__badge">{n.badge}</span>}
        </button>
      ))}

      <div className="sidebar__section-label">관리</div>
      {secondary.map(n => (
        <button key={n.key} className="nav-item">
          <Icon name={n.icon} />
          <span>{n.label}</span>
        </button>
      ))}

      <div className="sidebar__footer">
        <div className="avatar">김담</div>
        <div>
          <div className="sidebar__user-name">김담당</div>
          <div className="sidebar__user-role">교육운영팀</div>
        </div>
      </div>
    </aside>
  );
}

// -------------------------- Topbar --------------------------
function Topbar({ crumbs = [], onBack }) {
  return (
    <header className="topbar">
      {onBack && (
        <button className="crumb__back" onClick={onBack}>
          <Icon name="chevronLeft" style={{ width: 16, height: 16 }} />
          <span>뒤로</span>
        </button>
      )}
      <nav className="crumb">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="crumb__sep">/</span>}
            <span className={i === crumbs.length - 1 ? 'crumb__current' : ''}>{c}</span>
          </React.Fragment>
        ))}
      </nav>
      <div className="topbar__spacer" />
      <div className="topbar__search">
        <Icon name="search" style={{ width: 16, height: 16 }} />
        <span>과정, 멤버사 검색</span>
      </div>
      <button className="topbar__icon-btn" title="알림">
        <Icon name="bell" />
        <span className="dot" />
      </button>
      <button className="topbar__icon-btn" title="설정"><Icon name="setting" /></button>
    </header>
  );
}

// -------------------------- Modal --------------------------
function Modal({ title, subtitle, onClose, children, footer }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal__header">
          <div>
            <div className="modal__title">{title}</div>
            {subtitle && <div className="modal__subtitle">{subtitle}</div>}
          </div>
          <button className="modal__close" onClick={onClose} aria-label="닫기">
            <Icon name="close" />
          </button>
        </div>
        <div className="modal__body">{children}</div>
        {footer}
      </div>
    </div>
  );
}

Object.assign(window, { Icon, Sidebar, Topbar, Modal });
