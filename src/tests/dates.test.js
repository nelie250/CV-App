import { describe, expect, it } from 'vitest';
import { formatDate, isBefore, parseDate, PRESENT, yearsUpTo } from '../cv/dates';

const today = new Date(2026, 5, 15);

describe('dates', () => {
  it('reads what the pickers and older versions stored', () => {
    expect(parseDate('Mar 2024')).toEqual({ year: 2024, month: 3 });
    expect(parseDate('sept. 2024')).toEqual({ year: 2024, month: 9 });
    expect(parseDate('2024')).toEqual({ year: 2024, month: null });
    expect(parseDate('present')).toBe(PRESENT);
    expect(parseDate('Summer 2021')).toBeNull();
    expect(parseDate('')).toBeNull();
  });

  it('writes dates the way they are shown', () => {
    expect(formatDate({ year: 2024, month: 3 })).toBe('Mar 2024');
    expect(formatDate({ year: 2024, month: null })).toBe('2024');
  });

  it('compares by month only when both dates have one', () => {
    expect(isBefore(parseDate('Feb 2024'), parseDate('Mar 2024'))).toBe(true);
    expect(isBefore(parseDate('Mar 2024'), parseDate('Mar 2024'))).toBe(false);
    expect(isBefore(parseDate('2024'), parseDate('Mar 2024'))).toBe(false);
    expect(isBefore(parseDate('2023'), parseDate('Mar 2024'))).toBe(true);
    expect(isBefore(PRESENT, parseDate('Jul 2026'), today)).toBe(true);
    expect(isBefore(PRESENT, parseDate('Jun 2026'), today)).toBe(false);
  });

  it('lists years from newest to oldest', () => {
    const years = yearsUpTo(1, today);
    expect(years[0]).toBe(2027);
    expect(years.at(-1)).toBe(1950);
  });
});
