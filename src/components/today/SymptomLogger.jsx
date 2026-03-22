import { useState } from 'react';
import { Modal } from '../shared/Modal.jsx';
import { SeveritySlider } from '../shared/SeveritySlider.jsx';
import { Button } from '../shared/Button.jsx';
import { SYMPTOM_KEYS } from '../../constants/fodmap.js';
import { getTodayISO } from '../../logic/dateHelpers.js';

const emptyScores = () =>
  Object.fromEntries(SYMPTOM_KEYS.map(s => [s.id, 0]));

export function SymptomLogger({ isOpen, onClose, onSave, date, existingLog }) {
  const [phase, setPhase] = useState('question'); // 'question' | 'detail'
  const [scores, setScores] = useState(() =>
    existingLog
      ? Object.fromEntries(SYMPTOM_KEYS.map(s => [s.id, existingLog[s.id] ?? 0]))
      : emptyScores()
  );
  const [notes, setNotes] = useState(existingLog?.notes ?? '');

  const logDate = date ?? getTodayISO();

  function handleNoSymptoms() {
    onSave({ date: logDate, ...emptyScores(), notes: '', logged: true });
    resetAndClose();
  }

  function handleSaveDetail() {
    onSave({ date: logDate, ...scores, notes, logged: true });
    resetAndClose();
  }

  function resetAndClose() {
    setPhase('question');
    setScores(emptyScores());
    setNotes('');
    onClose();
  }

  function handleClose() {
    setPhase('question');
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      {phase === 'question' ? (
        <div className="symptom-logger__question">
          <h3 className="symptom-logger__q-title">Any symptoms today?</h3>
          <p className="symptom-logger__q-sub">
            Be honest — this shapes your personalised schedule.
          </p>
          <div className="symptom-logger__actions">
            <Button variant="success" size="lg" onClick={handleNoSymptoms}>
              ✓ No symptoms
            </Button>
            <Button variant="secondary" size="lg" onClick={() => setPhase('detail')}>
              Yes, log details
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <h3 className="symptom-logger__q-title">Rate your symptoms</h3>
          <p className="symptom-logger__q-sub">0 = none, 10 = severe</p>
          <div className="symptom-logger__rows mt-3">
            {SYMPTOM_KEYS.map(s => (
              <SeveritySlider
                key={s.id}
                id={s.id}
                label={s.label}
                emoji={s.emoji}
                value={scores[s.id]}
                onChange={val => setScores(prev => ({ ...prev, [s.id]: val }))}
              />
            ))}
          </div>
          <textarea
            className="notes-input mt-3"
            rows={2}
            placeholder="Any other observations… (optional)"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
          <div className="setup-nav mt-4">
            <Button variant="ghost" onClick={() => setPhase('question')}>← Back</Button>
            <Button variant="primary" onClick={handleSaveDetail}>Save log</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
