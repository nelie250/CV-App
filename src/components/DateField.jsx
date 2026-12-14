import { useId } from 'react';
import { formatDate, isBefore, MONTHS, parseDate, PRESENT, yearsUpTo } from '../cv/dates';

// `startValue` is the date this one may not come before, if there is one.
const DateField = ({ field, value, startValue = '', onChange }) => {
  const { name, label, half, yearOnly, allowPresent, yearsAhead = 1 } = field;
  const id = useId();
  const date = parseDate(value);
  const start = parseDate(startValue);
  const isPresent = date === PRESENT;
  const year = isPresent ? PRESENT : (date?.year ?? '');
  const month = date?.month ?? '';

  const isTooEarly = isBefore(date, start);
  const isUnknown = value.trim() !== '' && !date;

  // The current choice always stays listed, even when it is not allowed, so the
  // fields never show something different from the document.
  const years = yearsUpTo(yearsAhead).filter((option) => !isBefore({ year: option }, start));
  if (date && !isPresent && !years.includes(date.year)) years.push(date.year);
  const canBePresent = allowPresent && (isPresent || !isBefore(PRESENT, start));

  const changeYear = (next) => {
    if (next === '' || next === PRESENT) return onChange({ [name]: next });
    const withMonth = { year: Number(next), month: month || null };
    const isAllowed = !yearOnly && !isBefore(withMonth, start);
    return onChange({ [name]: formatDate(isAllowed ? withMonth : { year: next }) });
  };

  const changeMonth = (next) =>
    onChange({ [name]: formatDate({ year, month: next ? Number(next) : null }) });

  const note =
    (isTooEarly && 'This is before the start date. Choose a later date.') ||
    (isUnknown && `Now shows “${value.trim()}”. Choose a year to replace it.`);
  const shared = {
    'aria-describedby': note ? `${id}-note` : undefined,
    'aria-invalid': isTooEarly ? true : undefined,
  };

  return (
    <div
      className={half ? 'field field-half field-date' : 'field field-date'}
      role="group"
      aria-labelledby={`${id}-label`}
    >
      <span id={`${id}-label`} className="field-label">{label}</span>
      <div className="date-selects">
        <select
          {...shared}
          aria-label={`${label} year`}
          value={year}
          onChange={(event) => changeYear(event.target.value)}
        >
          <option value="">Year</option>
          {canBePresent && <option>{PRESENT}</option>}
          {years.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {!yearOnly && (
          <select
            {...shared}
            aria-label={`${label} month`}
            value={month}
            disabled={!date || isPresent}
            onChange={(event) => changeMonth(event.target.value)}
          >
            <option value="">Month</option>
            {MONTHS.map((option, index) => (
              <option
                key={option}
                value={index + 1}
                disabled={isBefore({ year, month: index + 1 }, start)}
              >
                {option}
              </option>
            ))}
          </select>
        )}
      </div>
      {note && (
        <p id={`${id}-note`} className={isTooEarly ? 'note note-error' : 'note'}>
          {note}
        </p>
      )}
    </div>
  );
};

export default DateField;
