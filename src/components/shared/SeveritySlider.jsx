export function SeveritySlider({ id, label, emoji, value, onChange }) {
  const num = Number(value) || 0;
  const isActive = num > 0;

  return (
    <div className="symptom-row">
      <div className="symptom-row__label">
        <span>{emoji} {label}</span>
        <span className={`symptom-row__score ${isActive ? 'symptom-row__score--active' : ''}`}>
          {num === 0 ? '—' : num}
        </span>
      </div>
      <input
        type="range"
        id={id}
        min="0"
        max="10"
        step="1"
        value={num}
        onChange={e => onChange(Number(e.target.value))}
        className="symptom-row__slider"
        aria-label={label}
      />
    </div>
  );
}
