import { useContext } from 'react';
import { AppContext } from '../../App.jsx';
import { Badge } from '../shared/Badge.jsx';
import { Button } from '../shared/Button.jsx';
import { deleteChallengeAction } from '../../state/actions.js';
import { FODMAP_CATEGORIES } from '../../constants/fodmap.js';
import { formatDisplay } from '../../logic/dateHelpers.js';

export function ChallengeCard({ challenge }) {
  const { dispatch } = useContext(AppContext);
  const category = FODMAP_CATEGORIES[challenge.fodmapId];

  const resultVariant = challenge.result === 'TOLERATES' ? 'tolerates'
    : challenge.result === 'SENSITIVE' ? 'sensitive' : 'neutral';

  const resultLabel = challenge.result === 'TOLERATES' ? 'Tolerates'
    : challenge.result === 'SENSITIVE' ? 'Sensitive' : 'In progress';

  const endDay = challenge.schedule[challenge.schedule.length - 1];

  function handleDelete() {
    if (window.confirm(`Delete the ${category.label} challenge? This cannot be undone.`)) {
      dispatch(deleteChallengeAction({ challengeId: challenge.id }));
    }
  }

  return (
    <div className="challenge-card card mb-2">
      <span className="challenge-card__emoji">{category.emoji}</span>
      <div className="challenge-card__body">
        <div className="challenge-card__title">{category.label}</div>
        <div className="challenge-card__sub">
          {challenge.testFood}
          {' · '}
          {formatDisplay(challenge.startDate)}
          {endDay && ` – ${formatDisplay(endDay.date)}`}
        </div>
        {(challenge.result === 'TOLERATES' && category.toleratesNote) && (
          <div className="challenge-card__sub mt-2">{category.toleratesNote}</div>
        )}
        {(challenge.result === 'SENSITIVE' && category.sensitiveNote) && (
          <div className="challenge-card__sub mt-2">{category.sensitiveNote}</div>
        )}
      </div>
      <div className="flex flex-col gap-2 items-center">
        <Badge variant={resultVariant}>{resultLabel}</Badge>
        {!challenge.active && challenge.result === 'IN_PROGRESS' && (
          <Button variant="danger" size="sm" onClick={handleDelete}>Delete</Button>
        )}
      </div>
    </div>
  );
}
