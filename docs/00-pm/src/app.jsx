// ============================================================
// Root — routes between list and dashboard
// ============================================================
const { useState: useStateApp, useEffect: useEffectApp } = React;

function App() {
  // 'list' | 'dashboard'
  const [view, setView] = useStateApp(() => {
    const saved = localStorage.getItem('crd.view');
    return saved || 'list';
  });
  useEffectApp(() => { localStorage.setItem('crd.view', view); }, [view]);

  const crumbs = view === 'list'
    ? ['mySUNI', '과정 결과']
    : ['mySUNI', '과정 결과', COURSE.name];

  return (
    <div className="app">
      <Sidebar active="courses" />
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar
          crumbs={crumbs}
          onBack={view === 'dashboard' ? () => setView('list') : null}
        />
        {view === 'list' && (
          <CourseListPage onOpenCourse={(id) => { if (id === 'lead-work') setView('dashboard'); }} />
        )}
        {view === 'dashboard' && (
          <DashboardPage onBack={() => setView('list')} />
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
