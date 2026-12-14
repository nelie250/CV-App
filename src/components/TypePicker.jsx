import { DOCUMENT_TYPES } from '../cv/schema';
import { countHiddenEntries } from '../cv/model';

const TypePicker = ({ cv, onChange }) => {
  const hidden = countHiddenEntries(cv);
  return (
    <fieldset className="type-picker">
      <legend>What do you want to make?</legend>
      <div className="type-options">
        {DOCUMENT_TYPES.map(({ id, label }) => (
          <label key={id}>
            <input
              type="radio"
              name="type"
              checked={cv.type === id}
              onChange={() => onChange({ type: id })}
            />
            {label}
          </label>
        ))}
      </div>
      <div role="status">
        <p className="note">{DOCUMENT_TYPES.find(({ id }) => id === cv.type).note}</p>
        {hidden > 0 && (
          <p className="note">
            {hidden === 1 ? '1 entry is' : `${hidden} entries are`} hidden, not deleted. Choose CV to show{' '}
            {hidden === 1 ? 'it' : 'them'}.
          </p>
        )}
      </div>
    </fieldset>
  );
};

export default TypePicker;
