import React, { useMemo } from 'react';
import {
  getMonthGrid,
  getDayNameShort,
  parseISODate,
  isToday,
  isSameDay
} from '../../utils/dateUtils';
import './MonthView.css';

/**
 * MonthView Component
 *
 * Displays a traditional calendar grid view for a single month.
 * Implements Outlook-style month calendar with day cells and audit indicators.
 *
 * Architecture: Grid-based calendar with smart audit placement and overflow handling.
 */
function MonthView({ audits, currentDate, getAuditsForDate, onAuditHover, onAuditLeave }) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  /**
   * Get calendar grid (7x5 or 7x6 grid with dates)
   */
  const calendarGrid = useMemo(() => {
    return getMonthGrid(year, month);
  }, [year, month]);

  /**
   * Get audits for a specific date
   */
  const getDateAudits = (date) => {
    if (!date) return [];
    return audits.filter(audit => {
      const auditDate = parseISODate(audit.startDateTime);
      return isSameDay(auditDate, date);
    });
  };

  /**
   * Get status color class
   */
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'status-completed';
      case 'In Progress':
        return 'status-in-progress';
      case 'Planned':
        return 'status-planned';
      case 'Delayed':
        return 'status-delayed';
      default:
        return '';
    }
  };

  /**
   * Render a day cell
   */
  const renderDayCell = (date, weekIndex, dayIndex) => {
    const key = `${weekIndex}-${dayIndex}`;

    // Empty cell
    if (!date) {
      return <div key={key} className="month-day-cell empty" aria-hidden="true"></div>;
    }

    const dateAudits = getDateAudits(date);
    const hasAudits = dateAudits.length > 0;
    const isCurrentMonth = date.getMonth() === month;
    const isTodayDate = isToday(date);

    const cellClasses = [
      'month-day-cell',
      !isCurrentMonth && 'other-month',
      isTodayDate && 'today',
      hasAudits && 'has-audits',
    ].filter(Boolean).join(' ');

    return (
      <div
        key={key}
        className={cellClasses}
        role="gridcell"
        aria-label={`${date.getDate()}, ${dateAudits.length} audits`}
      >
        {/* Day number */}
        <div className="day-number">{date.getDate()}</div>

        {/* Audit indicators */}
        {hasAudits && (
          <div className="day-audits">
            {dateAudits.slice(0, 3).map(audit => (
              <div
                key={audit.id}
                className={`audit-indicator ${getStatusClass(audit.status)}`}
                onMouseEnter={(e) => onAuditHover(audit, e)}
                onMouseLeave={onAuditLeave}
                role="button"
                tabIndex={0}
                aria-label={`Audit ${audit.id}`}
                title={`${audit.id} - ${audit.supplierName}`}
              >
                <span className="audit-indicator-id">{audit.id}</span>
                <span className="audit-indicator-supplier">{audit.supplierName}</span>
              </div>
            ))}
            {dateAudits.length > 3 && (
              <div className="audit-overflow">
                +{dateAudits.length - 3} more
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render week row
   */
  const renderWeekRow = (week, weekIndex) => {
    return (
      <div key={weekIndex} className="month-week-row" role="row">
        {week.map((date, dayIndex) => renderDayCell(date, weekIndex, dayIndex))}
      </div>
    );
  };

  return (
    <div className="month-view" role="grid" aria-label={`Calendar for ${year}-${month + 1}`}>
      {/* Day headers */}
      <div className="month-day-headers" role="row">
        {[0, 1, 2, 3, 4, 5, 6].map(day => (
          <div key={day} className="month-day-header" role="columnheader">
            {getDayNameShort(day)}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="month-grid">
        {calendarGrid.map((week, weekIndex) => renderWeekRow(week, weekIndex))}
      </div>
    </div>
  );
}

export default MonthView;
