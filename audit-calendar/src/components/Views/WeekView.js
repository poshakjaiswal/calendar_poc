import React, { useMemo } from 'react';
import { parseISODate, getDayNameShort, formatTime } from '../../utils/dateUtils';
import './WeekView.css';

/**
 * WeekView Component
 *
 * Displays a weekly calendar grid showing 7 days with audits scheduled for each day.
 * Similar to Outlook's week view with time-based scheduling.
 *
 * Architecture: 7-column grid layout with day headers and audit cards.
 */
function WeekView({ audits, currentDate, onAuditHover, onAuditLeave }) {
  /**
   * Get the start of the week (Sunday)
   */
  const weekStart = useMemo(() => {
    const date = new Date(currentDate);
    const day = date.getDay();
    const diff = date.getDate() - day; // Adjust to Sunday
    return new Date(date.setDate(diff));
  }, [currentDate]);

  /**
   * Generate array of 7 days for the week
   */
  const weekDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      days.push(date);
    }
    return days;
  }, [weekStart]);

  /**
   * Group audits by day of week
   */
  const auditsByDay = useMemo(() => {
    const grouped = Array.from({ length: 7 }, () => []);

    audits.forEach(audit => {
      const auditDate = parseISODate(audit.startDateTime);

      // Find which day of the week this audit belongs to
      for (let i = 0; i < 7; i++) {
        const weekDay = weekDays[i];
        if (
          auditDate.getFullYear() === weekDay.getFullYear() &&
          auditDate.getMonth() === weekDay.getMonth() &&
          auditDate.getDate() === weekDay.getDate()
        ) {
          grouped[i].push(audit);
          break;
        }
      }
    });

    // Sort audits within each day by start time
    grouped.forEach(dayAudits => {
      dayAudits.sort((a, b) => {
        return parseISODate(a.startDateTime) - parseISODate(b.startDateTime);
      });
    });

    return grouped;
  }, [audits, weekDays]);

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
   * Check if date is today
   */
  const isToday = (date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  /**
   * Render a single day column
   */
  const renderDayColumn = (dayIndex) => {
    const date = weekDays[dayIndex];
    const dayAudits = auditsByDay[dayIndex];
    const today = isToday(date);

    return (
      <div key={dayIndex} className={`week-day-column ${today ? 'today' : ''}`}>
        {/* Day header */}
        <div className={`week-day-header ${today ? 'today' : ''}`}>
          <div className="week-day-name">{getDayNameShort(date.getDay())}</div>
          <div className="week-day-date">{date.getDate()}</div>
        </div>

        {/* Day content - audits */}
        <div className="week-day-content">
          {dayAudits.length === 0 ? (
            <div className="week-day-empty">No audits</div>
          ) : (
            dayAudits.map(audit => (
              <div
                key={audit.id}
                className={`week-audit-card ${getStatusClass(audit.status)}`}
                onMouseEnter={(e) => onAuditHover(audit, e)}
                onMouseLeave={onAuditLeave}
                role="button"
                tabIndex={0}
              >
                <div className="week-audit-time">
                  {formatTime(parseISODate(audit.startDateTime))}
                </div>
                <div className="week-audit-title">
                  <span className="week-audit-id">#{audit.id}</span>
                </div>
                <div className="week-audit-supplier">{audit.supplierName}</div>
                <div className="week-audit-sqe">{audit.sqeName}</div>
                <div className={`week-audit-status ${getStatusClass(audit.status)}`}>
                  {audit.status}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="week-view" role="grid" aria-label="Week view">
      <div className="week-grid">
        {Array.from({ length: 7 }, (_, i) => renderDayColumn(i))}
      </div>
    </div>
  );
}

export default WeekView;
