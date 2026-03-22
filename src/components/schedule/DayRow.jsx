import { Badge } from '../shared/Badge.jsx';
import { formatDisplay, isTodayISO, isPastISO } from '../../logic/dateHelpers.js';
import { isSymptomDay, hasAnySymptom } from '../../logic/scheduleEngine.js';

export function DayRow({ day, log, onLogClick, isRetry }) {
  const isToday = isTodayISO(day.date);
  const isPast = isPastISO(day.date);
  const isLogged = !!log?.logged;
  const hadSymptoms = isLogged && isSymptomDay(log);
  const hadAnySymptom = isLogged && hasAnySymptom(log);

  const typeVariant = day.type === 'TEST' ? 'test'
    : day.type === 'RETRY' ? 'retry' : 'rest';

  const rowClass = [
    'day-row',
    isToday ? 'day-row--today' : '',
    !isToday && !isPast ? 'day-row--future' : '',
    hadSymptoms ? 'day-row--symptom' : '',
  ].filter(Boolean).join(' ');

  function logStatus() {
    if (!isLogged) return null;
    if (hadSymptoms) return '⚠ Symptoms';
    if (hadAnySymptom) return '· Mild';
    return '✓ Clear';
  }

  return (
    <div className={rowClass}>
      <div className={`day-row__date ${isToday ? 'day-row__date--today' : ''}`}>
        {formatDisplay(day.date)}
        {isToday && ' · Today'}
      </div>
      <div className="day-row__body">
        <Badge variant={typeVariant}>{day.type}</Badge>
        {isRetry && (
          <div className="day-row__note">↷ Schedule shifted due to symptoms</div>
        )}
        {isLogged && (
          <div className={`day-row__symptoms ${hadSymptoms ? 'day-row__symptoms--flagged' : ''}`}>
            {logStatus()}
          </div>
        )}
      </div>
      {(isPast || isToday) && day.type !== 'REST' && (
        <button
          style={{
            fontSize: '12px',
            color: isLogged ? 'var(--text-muted)' : 'var(--accent)',
            fontWeight: 500,
            flexShrink: 0,
          }}
          onClick={() => onLogClick && onLogClick(day.date)}
        >
          {isLogged ? 'Edit' : 'Log'}
        </button>
      )}
    </div>
  );
}
