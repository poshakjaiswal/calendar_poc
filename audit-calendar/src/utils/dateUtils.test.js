import {
  getFirstDayOfMonth,
  getLastDayOfMonth,
  getDaysInMonth,
  formatDateISO,
  formatDateTime,
  parseISODate,
  getMonthName,
  isSameDay,
  isToday,
  getMonthGrid,
} from './dateUtils';

describe('dateUtils', () => {
  describe('getFirstDayOfMonth', () => {
    test('returns first day of month', () => {
      const date = getFirstDayOfMonth(2026, 3); // April 2026
      expect(date.getDate()).toBe(1);
      expect(date.getMonth()).toBe(3);
      expect(date.getFullYear()).toBe(2026);
    });
  });

  describe('getLastDayOfMonth', () => {
    test('returns last day of month', () => {
      const date = getLastDayOfMonth(2026, 3); // April 2026
      expect(date.getDate()).toBe(30);
      expect(date.getMonth()).toBe(3);
    });

    test('handles February in leap year', () => {
      const date = getLastDayOfMonth(2024, 1); // Feb 2024
      expect(date.getDate()).toBe(29);
    });

    test('handles February in non-leap year', () => {
      const date = getLastDayOfMonth(2026, 1); // Feb 2026
      expect(date.getDate()).toBe(28);
    });
  });

  describe('getDaysInMonth', () => {
    test('returns correct number of days', () => {
      expect(getDaysInMonth(2026, 3)).toBe(30); // April
      expect(getDaysInMonth(2026, 0)).toBe(31); // January
      expect(getDaysInMonth(2026, 1)).toBe(28); // February
    });
  });

  describe('formatDateISO', () => {
    test('formats date as ISO string', () => {
      const date = new Date('2026-04-15');
      const formatted = formatDateISO(date);
      expect(formatted).toBe('2026-04-15');
    });
  });

  describe('formatDateTime', () => {
    test('formats date and time', () => {
      const date = new Date('2026-04-15T14:30:00');
      const formatted = formatDateTime(date);
      expect(formatted).toContain('Apr');
      expect(formatted).toContain('15');
      expect(formatted).toContain('2026');
    });
  });

  describe('parseISODate', () => {
    test('parses ISO date string', () => {
      const date = parseISODate('2026-04-15');
      expect(date.getFullYear()).toBe(2026);
      expect(date.getMonth()).toBe(3);
      expect(date.getDate()).toBe(15);
    });
  });

  describe('getMonthName', () => {
    test('returns correct month name', () => {
      expect(getMonthName(0)).toBe('January');
      expect(getMonthName(3)).toBe('April');
      expect(getMonthName(11)).toBe('December');
    });
  });

  describe('isSameDay', () => {
    test('returns true for same day', () => {
      const date1 = new Date('2026-04-15T10:00:00');
      const date2 = new Date('2026-04-15T15:00:00');
      expect(isSameDay(date1, date2)).toBe(true);
    });

    test('returns false for different days', () => {
      const date1 = new Date('2026-04-15');
      const date2 = new Date('2026-04-16');
      expect(isSameDay(date1, date2)).toBe(false);
    });
  });

  describe('getMonthGrid', () => {
    test('returns grid with correct number of weeks', () => {
      const grid = getMonthGrid(2026, 3); // April 2026
      expect(grid.length).toBeGreaterThanOrEqual(5);
      expect(grid.length).toBeLessThanOrEqual(6);
    });

    test('each week has 7 days', () => {
      const grid = getMonthGrid(2026, 3);
      grid.forEach(week => {
        expect(week.length).toBe(7);
      });
    });

    test('includes null for leading empty cells', () => {
      const grid = getMonthGrid(2026, 3); // April 2026 starts on Tuesday
      expect(grid[0][0]).toBeNull(); // Sunday
      expect(grid[0][1]).toBeNull(); // Monday
      expect(grid[0][2]).not.toBeNull(); // Tuesday (April 1)
    });
  });
});
