import { useContext } from 'react';
import { AppContext } from '../App.jsx';
import { Button } from './shared/Button.jsx';
import { completeChallengeAction, navigateAction } from '../state/actions.js';
import { FODMAP_CATEGORIES, FODMAP_ORDER } from '../constants/fodmap.js';

export function ResultScreen() {
  const { state, dispatch } = useContext(AppContext);
  const challenge = state.challenges.find(c => c.id === state.activeChallengeId);

  if (!challenge || challenge.result === 'IN_PROGRESS') return null;

  const category = FODMAP_CATEGORIES[challenge.fodmapId];
  const isTolerates = challenge.result === 'TOLERATES';
  const currentIdx = FODMAP_ORDER.indexOf(challenge.fodmapId);
  const nextFodmap = FODMAP_ORDER[currentIdx + 1]
    ? FODMAP_CATEGORIES[FODMAP_ORDER[currentIdx + 1]]
    : null;

  function handleDone() {
    dispatch(completeChallengeAction({ challengeId: challenge.id }));
    dispatch(navigateAction('history'));
  }

  function handleNextChallenge() {
    dispatch(completeChallengeAction({ challengeId: challenge.id }));
    dispatch(navigateAction('setup'));
  }

  return (
    <div className="result-screen">
      <div className="result-screen__icon">{isTolerates ? '🎉' : '⚠️'}</div>
      <h1 className="result-screen__title">
        {isTolerates ? 'You tolerate this!' : 'Sensitivity found'}
      </h1>
      <p className="result-screen__food">{category.emoji} {category.label}</p>

      <div className="result-screen__note">
        {isTolerates ? (
          <>
            <strong>Great news!</strong> You passed 3 test days without significant symptoms.{' '}
            {category.toleratesNote}
            {' '}You can reintroduce {category.label.toLowerCase()} foods into your diet.
          </>
        ) : (
          <>
            You experienced symptoms on 2 occasions, suggesting sensitivity to {category.label.toLowerCase()}.{' '}
            {category.sensitiveNote}
            {' '}Continue avoiding these foods and consider discussing tolerance thresholds with your dietitian.
          </>
        )}
      </div>

      {nextFodmap && (
        <div className="card mb-4">
          <p className="text-xs text-muted mb-2">UP NEXT</p>
          <p style={{ fontWeight: 600 }}>{nextFodmap.emoji} {nextFodmap.label}</p>
          <p className="text-sm text-muted mt-2">
            Wait 2–3 days (washout period) before starting your next challenge.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {!nextFodmap && (
          <div className="card mb-2" style={{ textAlign: 'center' }}>
            🏆 You've completed all 5 FODMAP groups!
          </div>
        )}
        {nextFodmap ? (
          <>
            <Button variant="primary" size="lg" onClick={handleNextChallenge}>
              Start next challenge →
            </Button>
            <Button variant="ghost" onClick={handleDone}>View history</Button>
          </>
        ) : (
          <Button variant="primary" onClick={handleDone}>View all results</Button>
        )}
      </div>
    </div>
  );
}
