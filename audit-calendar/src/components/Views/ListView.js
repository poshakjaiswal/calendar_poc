import React, { useMemo } from 'react';
import { formatDate, formatTime, parseISODate, getMonthName } from '../../utils/dateUtils';
import './ListView.css';

/**
 * ListView Component
 *
 * Displays audits grouped by day in a chronological list format.
 * Shows date headers with all audits scheduled for that day underneath.
 *
 * Architecture: Simple scrollable list with date groupings for easy scanning.
 */
function ListView({ audits = [], onAuditHover, onAuditLeave }) {
  /**
   * Group audits by date
   */
  const auditsByDate = useMemo(() => {
    const grouped = {};

    if (!audits || audits.length === 0) {
      return [];
    }

    audits.forEach((audit) => {
      const auditDate = parseISODate(audit.startDateTime);
      const dateKey = `${auditDate.getFullYear()}-${String(auditDate.getMonth() + 1).padStart(2, '0')}-${String(auditDate.getDate()).padStart(2, '0')}`;

      if (!grouped[dateKey]) {
        grouped[dateKey] = {
          date: auditDate,
          audits: []
        };
      }

      grouped[dateKey].audits.push(audit);
    });

    return Object.values(grouped).sort((a, b) => a.date - b.date);
  }, [audits]);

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
   * Format date header
   */
  const formatDateHeader = (date) => {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = dayNames[date.getDay()];
    const monthName = getMonthName(date.getMonth());
    const day = date.getDate();
    const year = date.getFullYear();

    return `${dayName}, ${monthName} ${day}, ${year}`;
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

  return (
    <div className="list-view-daywise" role="list" aria-label="Audits by day">
      {auditsByDate.length === 0 ? (
        <div className="list-empty">
          <p>No audits to display</p>
        </div>
      ) : (
        auditsByDate.map((group, groupIndex) => (
          <div key={groupIndex} className="day-group">
            {/* Date Header */}
            <div className={`day-header ${isToday(group.date) ? 'today' : ''}`}>
              <div className="day-header-content">
                <h3 className="day-title">{formatDateHeader(group.date)}</h3>
                <span className="day-count">
                  {group.audits.length} {group.audits.length === 1 ? 'audit' : 'audits'}
                </span>
              </div>
            </div>

            {/* Audits for this day */}
            <div className="day-audits">
              {group.audits.map((audit, auditIndex) => (
                <div
                  key={audit.id}
                  className={`audit-card ${getStatusClass(audit.status)}`}
                  onMouseEnter={(e) => onAuditHover(audit, e)}
                  onMouseLeave={onAuditLeave}
                  role="listitem"
                >
                  <div className="audit-card-header">
                    <div className="audit-card-time">
                      {formatTime(parseISODate(audit.startDateTime))}
                    </div>
                    <div className={`audit-card-status ${getStatusClass(audit.status)}`}>
                      {audit.status}
                    </div>
                  </div>

                  <div className="audit-card-body">
                    <div className="audit-card-main">
                      <h4 className="audit-card-title">
                        <span className="audit-id">#{audit.id}</span> - {audit.supplierName}
                      </h4>
                      <div className="audit-card-type">{audit.auditType}</div>
                    </div>

                    <div className="audit-card-details">
                      <div className="audit-detail-item">
                        <span className="detail-label">SQE:</span>
                        <span className="detail-value">{audit.sqeName}</span>
                      </div>
                      <div className="audit-detail-item">
                        <span className="detail-label">Region:</span>
                        <span className="detail-value">{audit.region}</span>
                      </div>
                      <div className="audit-detail-item">
                        <span className="detail-label">Operation Centre:</span>
                        <span className="detail-value">{audit.operationCentre}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ListView;
