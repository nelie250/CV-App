// Dates are stored as the text shown in the document: 'Mar 2024', '2024' or 'Present'.
export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const PRESENT = 'Present';
const FIRST_YEAR = 1950;

// Returns { year, month }, where month is 1-12 or null, or PRESENT. Text typed in
// older versions, such as 'Summer 2021', may not be a date and gives null.
export const parseDate = (value) => {
  const text = value.trim().toLowerCase();
  if (/^(present|now|current|ongoing)$/.test(text)) return PRESENT;
  const [, word, year] = text.match(/^(?:([a-z]{3,})\.?,? +)?(\d{4})$/) ?? [];
  if (!year) return null;
  if (!word) return { year: Number(year), month: null };
  const index = MONTHS.findIndex((month) => month.toLowerCase().startsWith(word));
  return index < 0 ? null : { year: Number(year), month: index + 1 };
};

export const formatDate = ({ year, month }) =>
  month ? `${MONTHS[month - 1].slice(0, 3)} ${year}` : String(year);

// Compares by month when both dates have one, and by year otherwise.
export const isBefore = (date, other, today = new Date()) => {
  if (!date || !other) return false;
  const resolve = (value) =>
    value === PRESENT ? { year: today.getFullYear(), month: today.getMonth() + 1 } : value;
  const [a, b] = [resolve(date), resolve(other)];
  if (a.year !== b.year) return a.year < b.year;
  return Boolean(a.month && b.month) && a.month < b.month;
};

// Newest first.
export const yearsUpTo = (yearsAhead, today = new Date()) => {
  const last = today.getFullYear() + yearsAhead;
  return Array.from({ length: last - FIRST_YEAR + 1 }, (_, index) => last - index);
};
