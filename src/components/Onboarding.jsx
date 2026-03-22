import { useState, useContext } from 'react';
import { AppContext } from '../App.jsx';
import { Button } from './shared/Button.jsx';
import { completeOnboardingAction } from '../state/actions.js';

const CHECKS = [
  {
    id: 'elimination',
    title: 'Completed the elimination phase',
    sub: 'At least 2–6 weeks on a strict low-FODMAP diet with symptoms under control.',
  },
  {
    id: 'readiness',
    title: 'Ready to test one at a time',
    sub: 'Continue your low-FODMAP baseline throughout — only the test food changes each day.',
  },
];

export function Onboarding() {
  const { dispatch } = useContext(AppContext);
  const [checked, setChecked] = useState(new Set());

  function toggle(id) {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const allChecked = CHECKS.every(c => checked.has(c.id));

  return (
    <div className="onboarding">
      <div className="onboarding__logo">🌿</div>
      <h1 className="onboarding__title">FODMAP Reintroduction</h1>
      <p className="onboarding__sub">
        Systematically reintroduce FODMAPs and discover your personal triggers.
      </p>

      <div className="onboarding__checks">
        {CHECKS.map(c => (
          <button
            key={c.id}
            className={`onboarding__check ${checked.has(c.id) ? 'onboarding__check--checked' : ''}`}
            onClick={() => toggle(c.id)}
          >
            <div className="onboarding__check-box">✓</div>
            <div className="onboarding__check-text">
              <div className="onboarding__check-title">{c.title}</div>
              <div className="onboarding__check-sub">{c.sub}</div>
            </div>
          </button>
        ))}
      </div>

      <Button
        variant="primary"
        size="lg"
        disabled={!allChecked}
        onClick={() => dispatch(completeOnboardingAction())}
      >
        Let's begin →
      </Button>

      {!allChecked && (
        <p className="text-sm text-muted mt-3">
          Tick both boxes to confirm you're ready
        </p>
      )}
    </div>
  );
}
