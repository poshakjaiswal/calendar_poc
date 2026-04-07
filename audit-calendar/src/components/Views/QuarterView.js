import React, { useMemo } from 'react';
import { getMonthName, parseISODate } from '../../utils/dateUtils';
import './QuarterView.css';

/**
 * QuarterView Component
 *
 * Displays a grid view for 3 or 6 months starting from the current date.
 * Reusable component that adapts based on monthCount prop.
 * Supports navigation to view next/previous periods.
 *
 * Architecture: Flexible grid that works for both quarter and half-year views.
 */
function QuarterView({ audits, currentDate, monthCount = 3, onAuditHover, onAuditLeave }) {
  const startMonth = currentDate.getMonth();
  const startYear = currentDate.getFullYear();

  /**
   * Get audits grouped by month for the period
   */
  const auditsByMonth = useMemo(() => {
    const grouped = Array.from({ length: monthCount }, () => []);

    audits.forEach(audit => {
      const auditDate = parseISODate(audit.startDateTime);

      // Calculate month offset from start date
      const auditYear = auditDate.getFullYear();
      const auditMonth = auditDate.getMonth();
      const monthOffset = (auditYear - startYear) * 12 + (auditMonth - startMonth);

      if (monthOffset >= 0 && monthOffset < monthCount) {
        grouped[monthOffset].push(audit);
      }
    });

    return grouped;
  }, [audits, startMonth, startYear, monthCount]);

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
   * Get status counts for display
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
   * Render a month card
   */
  const renderMonthCard = (monthOffset) => {
    const monthAudits = auditsByMonth[monthOffset];
    const counts = getStatusCounts(monthAudits);
    const total = monthAudits.length;

    // Calculate the actual month and year for this card
    const actualMonth = (startMonth + monthOffset) % 12;
    const actualYear = startYear + Math.floor((startMonth + monthOffset) / 12);
    const monthName = getMonthName(actualMonth);

    return (
      <div key={monthOffset} className="quarter-month-card" role="region" aria-label={`${monthName} ${actualYear}`}>
        {/* Month header */}
        <div className="quarter-month-header">
          <h3 className="quarter-month-title">{monthName} {actualYear}</h3>
          <div className="quarter-month-count">
            {total} {total === 1 ? 'audit' : 'audits'}
          </div>
        </div>

        {/* Status pills */}
        {total > 0 && (
          <div className="quarter-status-pills">
            {counts.completed > 0 && (
              <span className="status-pill status-completed">✓ {counts.completed}</span>
            )}
            {counts.inProgress > 0 && (
              <span className="status-pill status-in-progress">⟳ {counts.inProgress}</span>
            )}
            {counts.planned > 0 && (
              <span className="status-pill status-planned">◷ {counts.planned}</span>
            )}
            {counts.delayed > 0 && (
              <span className="status-pill status-delayed">⚠ {counts.delayed}</span>
            )}
          </div>
        )}

        {/* Audit list */}
        <div className="quarter-audit-list">
          {total === 0 ? (
            <div className="quarter-empty">No audits scheduled</div>
          ) : (
            monthAudits.map(audit => (
              <div
                key={audit.id}
                className={`quarter-audit-item ${getStatusClass(audit.status)}`}
                onMouseEnter={(e) => onAuditHover(audit, e)}
                onMouseLeave={onAuditLeave}
                role="button"
                tabIndex={0}
                aria-label={`Audit ${audit.id} - ${audit.supplierName}`}
              >
                <div className="audit-item-header">
                  <span className="audit-item-id">{audit.id}</span>
                  <span className={`audit-item-status ${getStatusClass(audit.status)}`}>
                    {audit.status}
                  </span>
                </div>
                <div className="audit-item-supplier">{audit.supplierName}</div>
                <div className="audit-item-footer">
                  <span className="audit-item-sqe">{audit.sqeName}</span>
                  <span className="audit-item-date">
                    {parseISODate(audit.startDateTime).getDate()} {getMonthName(parseISODate(audit.startDateTime).getMonth()).slice(0, 3)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`quarter-view quarter-view-${monthCount}`} role="grid" aria-label={`${monthCount}-month view`}>
      <div className="quarter-grid">
        {Array.from({ length: monthCount }, (_, i) => renderMonthCard(i))}
      </div>
    </div>
  );
}

export default QuarterView;
