import { useEffect, useRef } from 'react';
import { ACCENTS, TEMPLATES } from '../cv/schema';

const StylePicker = ({ template, accent, typeLabel, isChoosing, onToggle, onChange }) => {
  const toggle = useRef(null);
  const wasChoosing = useRef(isChoosing);

  // The gallery button that had focus is gone once a design is chosen.
  useEffect(() => {
    if (wasChoosing.current && !isChoosing) toggle.current.focus();
    wasChoosing.current = isChoosing;
  }, [isChoosing]);

  return (
    <div className="style-picker">
      <div className="design-toggle">
        <button type="button" ref={toggle} aria-expanded={isChoosing} onClick={onToggle}>
          {isChoosing ? `Back to ${typeLabel}` : 'Change design'}
        </button>
        <span>{TEMPLATES.find(({ id }) => id === template).label}</span>
      </div>
      <fieldset className="swatches">
        <legend className="visually-hidden">Colour</legend>
        {ACCENTS.map(({ value, label }) => (
          <label key={value} title={label}>
            <input
              type="radio"
              name="accent"
              aria-label={label}
              checked={accent === value}
              onChange={() => onChange({ accent: value })}
            />
            <span style={{ background: value }} />
          </label>
        ))}
      </fieldset>
    </div>
  );
};

export default StylePicker;
