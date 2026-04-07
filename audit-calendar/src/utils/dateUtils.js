/**
 * Date Utilities
 *
 * Centralized date manipulation functions for calendar operations.
 * All functions work with native Date objects for consistency.
 */

/**
 * Get the first day of a month
 * @param {number} year
 * @param {number} month - 0-indexed (0 = January)
 * @returns {Date}
 */
export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1);
}

/**
 * Get the last day of a month
 * @param {number} year
 * @param {number} month - 0-indexed
 * @returns {Date}
 */
export function getLastDayOfMonth(year, month) {
  return new Date(year, month + 1, 0);
}

/**
 * Get number of days in a month
 * @param {number} year
 * @param {number} month - 0-indexed
 * @returns {number}
 */
export function getDaysInMonth(year, month) {
  return getLastDayOfMonth(year, month).getDate();
}

/**
 * Get the day of week for the first day of month (0 = Sunday)
 * @param {number} year
 * @param {number} month - 0-indexed
 * @returns {number}
 */
export function getFirstDayOfWeek(year, month) {
  return getFirstDayOfMonth(year, month).getDay();
}

/**
 * Check if two dates are on the same day
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
export function isSameDay(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Check if a date is today
 * @param {Date} date
 * @returns {boolean}
 */
export function isToday(date) {
  return isSameDay(date, new Date());
}

/**
 * Format date as YYYY-MM-DD
 * @param {Date} date
 * @returns {string}
 */
export function formatDateISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format date as "Mon, Jan 15, 2026"
 * @param {Date} date
 * @returns {string}
 */
export function formatDateLong(date) {
  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Format date as "Jan 15, 2026"
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Format time as "10:30 AM"
 * @param {Date} date
 * @returns {string}
 */
export function formatTime(date) {
  const options = { hour: 'numeric', minute: '2-digit', hour12: true };
  return date.toLocaleTimeString('en-US', options);
}

/**
 * Format date and time as "Jan 15, 2026 10:30 AM"
 * @param {Date} date
 * @returns {string}
 */
export function formatDateTime(date) {
  const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  const timeOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
  const datePart = date.toLocaleDateString('en-US', dateOptions);
  const timePart = date.toLocaleTimeString('en-US', timeOptions);
  return `${datePart} ${timePart}`;
}

/**
 * Parse ISO date string to Date object
 * @param {string} dateString - "YYYY-MM-DD" or ISO string
 * @returns {Date}
 */
export function parseISODate(dateString) {
  return new Date(dateString);
}

/**
 * Get month name
 * @param {number} month - 0-indexed
 * @returns {string}
 */
export function getMonthName(month) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month];
}

/**
 * Get short month name
 * @param {number} month - 0-indexed
 * @returns {string}
 */
export function getMonthNameShort(month) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[month];
}

/**
 * Get day name
 * @param {number} day - 0 = Sunday
 * @returns {string}
 */
export function getDayName(day) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[day];
}

/**
 * Get short day name
 * @param {number} day - 0 = Sunday
 * @returns {string}
 */
export function getDayNameShort(day) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[day];
}

/**
 * Add months to a date
 * @param {Date} date
 * @param {number} months
 * @returns {Date}
 */
export function addMonths(date, months) {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
}

/**
 * Add days to a date
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
export function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
}

/**
 * Get calendar grid for a month (includes leading/trailing days)
 * Returns array of weeks, each week is array of dates
 * @param {number} year
 * @param {number} month - 0-indexed
 * @returns {Array<Array<Date|null>>}
 */
export function getMonthGrid(year, month) {
  const firstDay = getFirstDayOfWeek(year, month);
  const daysInMonth = getDaysInMonth(year, month);
  const grid = [];
  let week = [];

  // Add leading empty cells
  for (let i = 0; i < firstDay; i++) {
    week.push(null);
  }

  // Add days of month
  for (let day = 1; day <= daysInMonth; day++) {
    week.push(new Date(year, month, day));

    if (week.length === 7) {
      grid.push(week);
      week = [];
    }
  }

  // Add trailing empty cells
  if (week.length > 0) {
    while (week.length < 7) {
      week.push(null);
    }
    grid.push(week);
  }

  return grid;
}

/**
 * Get date range for a view type
 * @param {string} viewType - 'year', 'half', 'quarter', 'month'
 * @param {Date} referenceDate - The reference date for the view
 * @returns {{ start: Date, end: Date }}
 */
export function getDateRangeForView(viewType, referenceDate = new Date()) {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();

  switch (viewType) {
    case 'year':
      return {
        start: new Date(year, 0, 1),
        end: new Date(year, 11, 31, 23, 59, 59)
      };
    case 'half':
      const halfStart = month < 6 ? 0 : 6;
      return {
        start: new Date(year, halfStart, 1),
        end: new Date(year, halfStart + 5, getDaysInMonth(year, halfStart + 5), 23, 59, 59)
      };
    case 'quarter':
      const quarterStart = Math.floor(month / 3) * 3;
      return {
        start: new Date(year, quarterStart, 1),
        end: new Date(year, quarterStart + 2, getDaysInMonth(year, quarterStart + 2), 23, 59, 59)
      };
    case 'month':
    default:
      return {
        start: new Date(year, month, 1),
        end: new Date(year, month, getDaysInMonth(year, month), 23, 59, 59)
      };
  }
}

/**
 * Check if date falls within a range
 * @param {Date} date
 * @param {Date} start
 * @param {Date} end
 * @returns {boolean}
 */
export function isDateInRange(date, start, end) {
  return date >= start && date <= end;
}
