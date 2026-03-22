import { useContext } from 'react';
import { AppContext } from '../../App.jsx';
import { navigateAction } from '../../state/actions.js';
import { FODMAP_ORDER } from '../../constants/fodmap.js';

const NAV_ITEMS = [
  { view: 'today',    label: 'Today',    icon: '🏠' },
  { view: 'schedule', label: 'Schedule', icon: '📅' },
  { view: 'history',  label: 'History',  icon: '📋' },
  { view: 'setup',    label: 'New',      icon: '＋' },
];

export function AppShell({ children }) {
  const { state, dispatch } = useContext(AppContext);

  const completedCount = state.challenges.filter(c => c.result !== 'IN_PROGRESS').length;
  const totalFodmaps = FODMAP_ORDER.length;
  const showProgress = state.challenges.length > 0;

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-header__title">FODMAP Tracker</h1>
        {showProgress && (
          <span className="progress-pill">
            {completedCount}/{totalFodmaps} done
          </span>
        )}
      </header>

      <main className="app-main">
        {children}
      </main>

      <nav className="app-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.view}
            className={`app-nav__btn ${state.currentView === item.view ? 'app-nav__btn--active' : ''}`}
            onClick={() => dispatch(navigateAction(item.view))}
            aria-label={item.label}
          >
            <span className="app-nav__icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
