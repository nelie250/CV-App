import { useId, useState } from 'react';
import { isEmailValid } from '../cv/model';

const Field = ({ field, value, onChange, autoFocus }) => {
  const { name, label, type = 'text', placeholder, autoComplete = 'off', hint, options, half } = field;
  const id = useId();
  const [isTouched, setIsTouched] = useState(false);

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

  return (
    <div className={half ? 'field field-half' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {type === 'textarea' && <textarea {...shared} rows={4} placeholder={placeholder} />}
      {type === 'select' && (
        <select {...shared}>
          <option value="">Not shown</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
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
