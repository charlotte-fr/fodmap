import { useState, useContext } from 'react';
import { AppContext } from '../../App.jsx';
import { Badge } from '../shared/Badge.jsx';
import { Button } from '../shared/Button.jsx';
import { SymptomLogger } from './SymptomLogger.jsx';
import { getTodayISO, formatDisplay, isPastISO } from '../../logic/dateHelpers.js';
import { findTodayEntry, findOverdueDay } from '../../logic/scheduleEngine.js';
import { logSymptomsAction, navigateAction } from '../../state/actions.js';
import { FODMAP_CATEGORIES, FODMAP_ORDER } from '../../constants/fodmap.js';

export function TodayCard() {
  const { state, dispatch } = useContext(AppContext);
  const [loggerOpen, setLoggerOpen] = useState(false);
  const [loggerDate, setLoggerDate] = useState(null);

  const challenge = state.challenges.find(c => c.id === state.activeChallengeId);

  function handleSaveLog(log) {
    dispatch(logSymptomsAction({ challengeId: challenge.id, log }));
  }

  function openLogger(date) {
    setLoggerDate(date);
    setLoggerOpen(true);
  }

  if (!challenge) {
    return (
      <div className="empty-state">
        <div className="empty-state__emoji">🥗</div>
        <h2 className="empty-state__title">No active challenge</h2>
        <p className="empty-state__body">
          Start your FODMAP reintroduction by setting up a new challenge.
        </p>
        <Button variant="primary" onClick={() => dispatch(navigateAction('setup'))}>
          Start a challenge
        </Button>
      </div>
    );
  }

  const category = FODMAP_CATEGORIES[challenge.fodmapId];
  const todayEntry = findTodayEntry(challenge.schedule);
  const overdueDay = findOverdueDay(challenge.schedule, challenge.symptomLogs);
  const todayISO = getTodayISO();
  const todayLog = challenge.symptomLogs.find(l => l.date === todayISO);
  const currentIdx = FODMAP_ORDER.indexOf(challenge.fodmapId);
  const progressText = `${currentIdx + 1} of ${FODMAP_ORDER.length}`;

  const overdueWarning = overdueDay && overdueDay.date !== todayISO && (
    <div className="warning-banner">
      <span>⚠️</span>
      <span>
        Unlogged day: <strong>{formatDisplay(overdueDay.date)}</strong>.{' '}
        <button className="warning-banner__link" onClick={() => openLogger(overdueDay.date)}>
          Log it now
        </button>
      </span>
    </div>
  );

  if (!todayEntry) {
    return (
      <>
        {overdueWarning}
        <div className="card today-card">
          <div className="today-card__eyebrow">{category.emoji} {category.label} · {progressText}</div>
          <h2 className="today-card__title">No entry for today</h2>
          <p className="today-card__note">
            {isPastISO(challenge.startDate)
              ? 'This challenge has finished.'
              : `Challenge starts ${formatDisplay(challenge.startDate)}.`}
          </p>
        </div>
      </>
    );
  }

  const isLogged = !!todayLog?.logged;
  const typeVariant = todayEntry.type === 'TEST' ? 'test'
    : todayEntry.type === 'RETRY' ? 'retry' : 'rest';

  const instructions = {
    TEST: {
      title: `Test day — ${category.label}`,
      dose: challenge.testFood,
      note: 'Eat with a low-FODMAP meal. Follow your usual baseline diet for the rest of the day.',
    },
    RETRY: {
      title: `Retry day — ${category.label}`,
      dose: challenge.testFood,
      note: 'You had symptoms last time. If they recur, this FODMAP is likely a personal trigger.',
    },
    REST: {
      title: 'Rest day',
      dose: null,
      note: `Avoid ${category.label.toLowerCase()} today. Symptoms from yesterday's test may still appear.`,
    },
  }[todayEntry.type];

  return (
    <>
      {overdueWarning}
      <div className="card today-card">
        <div className="today-card__eyebrow">
          <span>{category.emoji} {category.label}</span>
          <span> · </span>
          <Badge variant="progress">{progressText}</Badge>
          <span> · </span>
          <Badge variant={typeVariant}>{todayEntry.type}</Badge>
        </div>

        <h2 className="today-card__title">{instructions.title}</h2>

        {instructions.dose && (
          <div className="today-card__dose">🍽 {instructions.dose}</div>
        )}

        <p className="today-card__note">{instructions.note}</p>

        <div className="mt-4">
          {isLogged ? (
            <div className="today-card__logged">
              <span>✓ Logged</span>
              <button
                className="warning-banner__link"
                onClick={() => openLogger(todayISO)}
              >
                Edit
              </button>
            </div>
          ) : todayEntry.type !== 'REST' ? (
            <Button variant="primary" size="lg" onClick={() => openLogger(todayISO)}>
              Log symptoms
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => openLogger(todayISO)}>
              Log symptoms (optional)
            </Button>
          )}
        </div>
      </div>

      <SymptomLogger
        isOpen={loggerOpen}
        onClose={() => setLoggerOpen(false)}
        onSave={handleSaveLog}
        date={loggerDate}
        existingLog={challenge.symptomLogs.find(l => l.date === loggerDate)}
      />
    </>
  );
}
