import { useState, useContext } from 'react';
import { AppContext } from '../../App.jsx';
import { DayRow } from './DayRow.jsx';
import { SymptomLogger } from '../today/SymptomLogger.jsx';
import { Badge } from '../shared/Badge.jsx';
import { Button } from '../shared/Button.jsx';
import { logSymptomsAction, navigateAction } from '../../state/actions.js';
import { FODMAP_CATEGORIES, FODMAP_ORDER } from '../../constants/fodmap.js';

export function ScheduleTimeline() {
  const { state, dispatch } = useContext(AppContext);
  const [loggerOpen, setLoggerOpen] = useState(false);
  const [loggerDate, setLoggerDate] = useState(null);

  const challenge = state.challenges.find(c => c.id === state.activeChallengeId);

  if (!challenge) {
    return (
      <div className="empty-state">
        <div className="empty-state__emoji">📅</div>
        <h2 className="empty-state__title">No active challenge</h2>
        <p className="empty-state__body">Set up a challenge to see your schedule.</p>
        <Button variant="primary" onClick={() => dispatch(navigateAction('setup'))}>
          Start a challenge
        </Button>
      </div>
    );
  }

  const category = FODMAP_CATEGORIES[challenge.fodmapId];
  const currentIdx = FODMAP_ORDER.indexOf(challenge.fodmapId);
  const progressText = `${currentIdx + 1} of ${FODMAP_ORDER.length}`;
  const retryDates = new Set(
    challenge.schedule.filter(d => d.type === 'RETRY').map(d => d.date)
  );

  function handleLogClick(date) {
    setLoggerDate(date);
    setLoggerOpen(true);
  }

  function handleSaveLog(log) {
    dispatch(logSymptomsAction({ challengeId: challenge.id, log }));
  }

  return (
    <div className="schedule-timeline">
      <div className="card mb-3">
        <div className="flex items-center justify-between mb-2">
          <span style={{ fontWeight: 600 }}>{category.emoji} {category.label}</span>
          <Badge variant="progress">{progressText}</Badge>
        </div>
        <p className="text-sm text-muted">Testing: <strong>{challenge.testFood}</strong></p>
        <p className="text-sm text-muted mt-2">
          {challenge.testsPassed}/3 tests passed
          {challenge.result !== 'IN_PROGRESS' && (
            <> · <Badge variant={challenge.result === 'TOLERATES' ? 'tolerates' : 'sensitive'}>
              {challenge.result === 'TOLERATES' ? 'Tolerates' : 'Sensitive'}
            </Badge></>
          )}
        </p>
      </div>

      <div className="flex gap-2 mb-3">
        <Badge variant="test">TEST</Badge>
        <Badge variant="rest">REST</Badge>
        <Badge variant="retry">RETRY</Badge>
      </div>

      <div className="schedule-timeline">
        {challenge.schedule.map(day => {
          const log = challenge.symptomLogs.find(l => l.date === day.date);
          return (
            <DayRow
              key={day.date}
              day={day}
              log={log}
              onLogClick={handleLogClick}
              isRetry={retryDates.has(day.date)}
            />
          );
        })}
      </div>

      <SymptomLogger
        isOpen={loggerOpen}
        onClose={() => setLoggerOpen(false)}
        onSave={handleSaveLog}
        date={loggerDate}
        existingLog={challenge.symptomLogs.find(l => l.date === loggerDate)}
      />
    </div>
  );
}
