import { useContext } from 'react';
import { AppContext } from '../../App.jsx';
import { ChallengeCard } from './ChallengeCard.jsx';
import { Button } from '../shared/Button.jsx';
import { navigateAction } from '../../state/actions.js';
import { FODMAP_ORDER } from '../../constants/fodmap.js';

export function ChallengeHistory() {
  const { state, dispatch } = useContext(AppContext);

  const sorted = [...state.challenges].sort((a, b) => {
    const oa = FODMAP_ORDER.indexOf(a.fodmapId);
    const ob = FODMAP_ORDER.indexOf(b.fodmapId);
    if (oa !== ob) return oa - ob;
    return a.createdAt < b.createdAt ? -1 : 1;
  });

  const completed = sorted.filter(c => c.result !== 'IN_PROGRESS');
  const inProgress = sorted.filter(c => c.result === 'IN_PROGRESS');

  if (state.challenges.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__emoji">📋</div>
        <h2 className="empty-state__title">No challenges yet</h2>
        <p className="empty-state__body">
          Complete your first FODMAP challenge to see results here.
        </p>
        <Button variant="primary" onClick={() => dispatch(navigateAction('setup'))}>
          Start a challenge
        </Button>
      </div>
    );
  }

  return (
    <div>
      {inProgress.length > 0 && (
        <section className="mb-4">
          <p className="section-title">In progress</p>
          {inProgress.map(c => <ChallengeCard key={c.id} challenge={c} />)}
        </section>
      )}

      {completed.length > 0 && (
        <section className="mb-4">
          <p className="section-title">Completed</p>
          {completed.map(c => <ChallengeCard key={c.id} challenge={c} />)}
        </section>
      )}

      <div className="mt-4">
        <Button variant="secondary" onClick={() => dispatch(navigateAction('setup'))}>
          + New challenge
        </Button>
      </div>
    </div>
  );
}
