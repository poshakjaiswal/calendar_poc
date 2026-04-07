import React, { useMemo } from 'react';
import { getMonthNameShort, parseISODate } from '../../utils/dateUtils';
import './YearView.css';

/**
 * YearView Component
 *
 * Displays a 12-month grid view starting from the current date.
 * Each month shows a summary of audits with counts by status.
 * Supports navigation to view next/previous 12 months.
 *
 * Architecture: Grid layout with month cards, optimized for quick overview.
 */
function YearView({ audits, currentDate, onAuditHover, onAuditLeave }) {
  const startMonth = currentDate.getMonth();
  const startYear = currentDate.getFullYear();

  /**
   * Get audits grouped by month (12 months starting from currentDate)
   */
  const auditsByMonth = useMemo(() => {
    const grouped = Array.from({ length: 12 }, () => []);

    audits.forEach(audit => {
      const auditDate = parseISODate(audit.startDateTime);

      // Calculate month offset from start date
      const auditYear = auditDate.getFullYear();
      const auditMonth = auditDate.getMonth();
      const monthOffset = (auditYear - startYear) * 12 + (auditMonth - startMonth);

      if (monthOffset >= 0 && monthOffset < 12) {
        grouped[monthOffset].push(audit);
      }
    });

    return grouped;
  }, [audits, startMonth, startYear]);

  /**
   * Get status counts for a month
   */
  const getStatusCounts = (monthAudits) => {
    return {
      completed: monthAudits.filter(a => a.status === 'Completed').length,
      inProgress: monthAudits.filter(a => a.status === 'In Progress').length,
      planned: monthAudits.filter(a => a.status === 'Planned').length,
      delayed: monthAudits.filter(a => a.status === 'Delayed').length,
    };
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
   * Render a month card
   */
  const renderMonthCard = (monthOffset) => {
    const monthAudits = auditsByMonth[monthOffset];
    const counts = getStatusCounts(monthAudits);
    const total = monthAudits.length;

    // Calculate the actual month and year for this card
    const actualMonth = (startMonth + monthOffset) % 12;
    const actualYear = startYear + Math.floor((startMonth + monthOffset) / 12);
    const monthName = getMonthNameShort(actualMonth);

    return (
      <div key={monthOffset} className="year-month-card" role="region" aria-label={`${monthName} ${actualYear}`}>
        {/* Month header */}
        <div className="month-card-header">
          <h3 className="month-card-title">{monthName} {actualYear}</h3>
          <span className="month-card-count">{total}</span>
        </div>

        {/* Status summary */}
        {total > 0 && (
          <div className="month-card-summary">
            {counts.completed > 0 && (
              <div className="status-indicator status-completed">
                <span className="status-dot"></span>
                <span className="status-label">Completed: {counts.completed}</span>
              </div>
            )}
            {counts.inProgress > 0 && (
              <div className="status-indicator status-in-progress">
                <span className="status-dot"></span>
                <span className="status-label">In Progress: {counts.inProgress}</span>
              </div>
            )}
            {counts.planned > 0 && (
              <div className="status-indicator status-planned">
                <span className="status-dot"></span>
                <span className="status-label">Planned: {counts.planned}</span>
              </div>
            )}
            {counts.delayed > 0 && (
              <div className="status-indicator status-delayed">
                <span className="status-dot"></span>
                <span className="status-label">Delayed: {counts.delayed}</span>
              </div>
            )}
          </div>
        )}

        {/* Audit list */}
        <div className="month-card-audits">
          {total === 0 ? (
            <div className="month-card-empty">No audits</div>
          ) : (
            monthAudits.slice(0, 5).map(audit => (
              <div
                key={audit.id}
                className={`audit-item ${getStatusClass(audit.status)}`}
                onMouseEnter={(e) => onAuditHover(audit, e)}
                onMouseLeave={onAuditLeave}
                role="button"
                tabIndex={0}
                aria-label={`Audit ${audit.id} - ${audit.supplierName}`}
              >
                <span className="audit-id">{audit.id}</span>
                <span className="audit-supplier">{audit.supplierName}</span>
              </div>
            ))
          )}
          {total > 5 && (
            <div className="audit-more">
              +{total - 5} more
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="year-view" role="grid" aria-label={`12 months from ${getMonthNameShort(startMonth)} ${startYear}`}>
      <div className="year-grid">
        {Array.from({ length: 12 }, (_, i) => renderMonthCard(i))}
      </div>
    </div>
  );
}

export default YearView;
