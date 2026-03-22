import { createContext } from 'react';
import { useAppState } from './hooks/useAppState.js';
import { AppShell } from './components/layout/AppShell.jsx';
import { Onboarding } from './components/Onboarding.jsx';
import { TodayCard } from './components/today/TodayCard.jsx';
import { ScheduleTimeline } from './components/schedule/ScheduleTimeline.jsx';
import { ChallengeHistory } from './components/challenges/ChallengeHistory.jsx';
import { ChallengeSetup } from './components/challenges/ChallengeSetup.jsx';
import { ResultScreen } from './components/ResultScreen.jsx';

export const AppContext = createContext(null);

function ViewRouter({ currentView }) {
  switch (currentView) {
    case 'today':    return <TodayCard />;
    case 'schedule': return <ScheduleTimeline />;
    case 'history':  return <ChallengeHistory />;
    case 'setup':    return <ChallengeSetup />;
    case 'result':   return <ResultScreen />;
    default:         return <TodayCard />;
  }
}

export default function App() {
  const { state, dispatch } = useAppState();

  if (!state.hasOnboarded) {
    return (
      <AppContext.Provider value={{ state, dispatch }}>
        <Onboarding />
      </AppContext.Provider>
    );
  }

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <AppShell>
        <ViewRouter currentView={state.currentView} />
      </AppShell>
    </AppContext.Provider>
  );
}
