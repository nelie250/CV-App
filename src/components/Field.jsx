import { useId, useState } from 'react';
import { isEmailValid } from '../cv/model';

const OTHER = '__other__';

const Field = ({ field, value, onChange, autoFocus }) => {
  const { name, label, type = 'text', placeholder, autoComplete = 'off', hint, half } = field;
  const { options, emptyLabel, otherLabel } = field; // only for type 'select'
  const id = useId();
  const [isTouched, setIsTouched] = useState(false);
  const [isOther, setIsOther] = useState(
    Boolean(otherLabel) && value.trim() !== '' && !options.includes(value),
  );

  const error =
    type === 'email' && isTouched && value.trim() && !isEmailValid(value)
      ? 'Check this email address. It should look like name@example.com.'
      : null;
  const note = error ?? hint;

  const shared = {
    id,
    name,
    value,
    autoFocus,
    onChange: (event) => onChange({ [name]: event.target.value }),
    onBlur: () => setIsTouched(true),
    'aria-describedby': note ? `${id}-note` : undefined,
    'aria-invalid': error ? true : undefined,
  };

  const choose = (event) => {
    const picked = event.target.value;
    setIsOther(picked === OTHER);
    onChange({ [name]: picked === OTHER ? '' : picked });
  };

  return (
    <div className={half ? 'field field-half' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {type === 'textarea' && <textarea {...shared} rows={4} placeholder={placeholder} />}
      {type === 'select' && (
        <select {...shared} value={isOther ? OTHER : value} onChange={choose}>
          <option value="">{emptyLabel}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
          {otherLabel && <option value={OTHER}>{otherLabel}…</option>}
        </select>
      )}
      {isOther && (
        <input
          className="field-other"
          aria-label={otherLabel}
          placeholder="Type its name"
          autoComplete="off"
          autoFocus={value === ''}
          value={value}
          onChange={(event) => onChange({ [name]: event.target.value })}
        />
      )}
      {type !== 'textarea' && type !== 'select' && (
        <input {...shared} type={type} placeholder={placeholder} autoComplete={autoComplete} />
      )}
      {note && (
        <p id={`${id}-note`} className={error ? 'note note-error' : 'note'}>
          {note}
        </p>
      )}
    </div>
  );
};

export default Field;
