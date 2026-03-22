import { useState, useContext } from 'react';
import { AppContext } from '../../App.jsx';
import { Button } from '../shared/Button.jsx';
import { Badge } from '../shared/Badge.jsx';
import { startChallengeAction, navigateAction } from '../../state/actions.js';
import { FODMAP_CATEGORIES, FODMAP_ORDER } from '../../constants/fodmap.js';
import { getTodayISO } from '../../logic/dateHelpers.js';

export function ChallengeSetup() {
  const { state, dispatch } = useContext(AppContext);
  const [step, setStep] = useState(1);
  const [selectedFodmap, setSelectedFodmap] = useState(null);
  const [selectedFood, setSelectedFood] = useState('');
  const [customFood, setCustomFood] = useState('');
  const [startDate, setStartDate] = useState(getTodayISO());

  const completedFodmapIds = new Set(
    state.challenges.filter(c => c.result !== 'IN_PROGRESS').map(c => c.fodmapId)
  );

  function handleSelectFodmap(id) {
    setSelectedFodmap(id);
    setSelectedFood('');
    setCustomFood('');
  }

  function handleStart() {
    const food = selectedFood === '__custom__' ? customFood.trim() : selectedFood;
    if (!food || !selectedFodmap || !startDate) return;
    dispatch(startChallengeAction({ fodmapId: selectedFodmap, testFood: food, startDate }));
    dispatch(navigateAction('today'));
  }

  const category = selectedFodmap ? FODMAP_CATEGORIES[selectedFodmap] : null;

  return (
    <div>
      {/* Step dots */}
      <div className="setup-steps mb-4">
        {[1, 2, 3].map(n => (
          <div
            key={n}
            className={[
              'setup-step-dot',
              step === n ? 'setup-step-dot--active' : '',
              step > n ? 'setup-step-dot--done' : '',
            ].filter(Boolean).join(' ')}
          />
        ))}
      </div>

      {step === 1 && (
        <div>
          <p className="section-title">Step 1 — FODMAP group</p>
          <div className="fodmap-grid">
            {FODMAP_ORDER.map((id, idx) => {
              const cat = FODMAP_CATEGORIES[id];
              const done = completedFodmapIds.has(id);
              const active = state.challenges.find(c => c.fodmapId === id && c.active);
              return (
                <button
                  key={id}
                  className={[
                    'fodmap-option',
                    selectedFodmap === id ? 'fodmap-option--selected' : '',
                    done || active ? 'fodmap-option--done' : '',
                  ].filter(Boolean).join(' ')}
                  onClick={() => !active && handleSelectFodmap(id)}
                  disabled={!!active}
                >
                  <span className="fodmap-option__emoji">{cat.emoji}</span>
                  <span className="fodmap-option__label">{cat.label}</span>
                  <span className="fodmap-option__sub">
                    #{idx + 1}
                    {done && ' · Done'}
                    {active && ' · Active'}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="setup-nav">
            <Button variant="primary" disabled={!selectedFodmap} onClick={() => setStep(2)}>
              Next →
            </Button>
          </div>
        </div>
      )}

      {step === 2 && category && (
        <div>
          <p className="section-title">Step 2 — Test food</p>
          <p className="text-sm text-muted mb-3">
            {category.emoji} {category.label} — {category.description}
          </p>
          <div className="food-options">
            {category.foods.map(food => (
              <button
                key={food.id}
                className={`food-option ${selectedFood === food.label ? 'food-option--selected' : ''}`}
                onClick={() => setSelectedFood(food.label)}
              >
                <span className="food-option__check">✓</span>
                {food.label}
              </button>
            ))}
            <button
              className={`food-option ${selectedFood === '__custom__' ? 'food-option--selected' : ''}`}
              onClick={() => setSelectedFood('__custom__')}
            >
              <span className="food-option__check">✓</span>
              Other…
            </button>
          </div>
          {selectedFood === '__custom__' && (
            <input
              className="custom-food-input"
              type="text"
              placeholder="Describe your test food and dose"
              value={customFood}
              onChange={e => setCustomFood(e.target.value)}
              autoFocus
            />
          )}
          <div className="setup-nav mt-4">
            <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
            <Button
              variant="primary"
              disabled={!selectedFood || (selectedFood === '__custom__' && !customFood.trim())}
              onClick={() => setStep(3)}
            >
              Next →
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="section-title">Step 3 — Start date</p>
          <p className="text-sm text-muted mb-3">
            Pick any day — the schedule adjusts automatically.
          </p>
          <input
            type="date"
            className="date-input"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />
          <div className="card mt-3">
            <p className="text-sm"><strong>FODMAP:</strong> {category?.emoji} {category?.label}</p>
            <p className="text-sm mt-2">
              <strong>Food:</strong> {selectedFood === '__custom__' ? customFood : selectedFood}
            </p>
            <p className="text-sm mt-2"><strong>Start:</strong> {startDate}</p>
          </div>
          <div className="setup-nav mt-4">
            <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
            <Button variant="primary" onClick={handleStart}>Start challenge</Button>
          </div>
        </div>
      )}
    </div>
  );
}
