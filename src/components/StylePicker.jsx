import { ACCENTS, TEMPLATES } from '../cv/schema';

const StylePicker = ({ template, accent, onChange }) => (
  <div className="style-picker">
    <fieldset className="segmented">
      <legend className="visually-hidden">Layout</legend>
      {TEMPLATES.map(({ id, label }) => (
        <label key={id}>
          <input
            type="radio"
            name="template"
            checked={template === id}
            onChange={() => onChange({ template: id })}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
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

export default StylePicker;
