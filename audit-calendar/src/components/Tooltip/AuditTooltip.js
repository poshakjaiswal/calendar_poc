import React, { useEffect, useRef } from 'react';
import { formatDateTime } from '../../utils/dateUtils';
import './AuditTooltip.css';

/**
 * AuditTooltip Component
 *
 * Displays detailed audit information in a popover.
 * Implements Outlook-style tooltip with smart positioning.
 *
 * Architecture: Portal-rendered tooltip with auto-positioning to stay in viewport.
 */
function AuditTooltip({ audit, position, onClose }) {
  const tooltipRef = useRef(null);

  /**
   * Auto-position tooltip to stay within viewport
   */
  useEffect(() => {
    if (!tooltipRef.current) return;

    const tooltip = tooltipRef.current;
    const rect = tooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let { x, y } = position;

    // Adjust horizontal position
    if (x + rect.width > viewportWidth - 20) {
      x = viewportWidth - rect.width - 20;
    }
    if (x < 20) {
      x = 20;
    }

    // Adjust vertical position
    if (y + rect.height > viewportHeight - 20) {
      y = y - rect.height - 20;
    }
    if (y < 20) {
      y = 20;
    }

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }, [position]);

  /**
   * Get status color
   */
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#107c10';
      case 'In Progress':
        return '#0078d4';
      case 'Planned':
        return '#8a8886';
      case 'Delayed':
        return '#d13438';
      default:
        return '#605e5c';
    }
  };

  /**
   * Get status icon
   */
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return '✓';
      case 'In Progress':
        return '⟳';
      case 'Planned':
        return '◷';
      case 'Delayed':
        return '⚠';
      default:
        return '●';
    }
  };

  return (
    <div
      ref={tooltipRef}
      className="audit-tooltip"
      role="dialog"
      aria-label="Audit details"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close button */}
      <button
        className="tooltip-close btn-icon"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>

      {/* Header */}
      <div className="tooltip-header">
        <h3 className="tooltip-title">{audit.id}</h3>
        <div
          className="tooltip-status"
          style={{
            backgroundColor: getStatusColor(audit.status),
          }}
        >
          <span className="status-icon">{getStatusIcon(audit.status)}</span>
          <span className="status-text">{audit.status}</span>
        </div>
      </div>

      {/* Content */}
      <div className="tooltip-content">
        <div className="tooltip-section">
          <label className="tooltip-label">Supplier</label>
          <p className="tooltip-value">{audit.supplierName}</p>
        </div>

        <div className="tooltip-section">
          <label className="tooltip-label">SQE</label>
          <p className="tooltip-value">{audit.sqeName}</p>
        </div>

        <div className="tooltip-row">
          <div className="tooltip-section">
            <label className="tooltip-label">Region</label>
            <p className="tooltip-value">{audit.region}</p>
          </div>

          <div className="tooltip-section">
            <label className="tooltip-label">Operation Centre</label>
            <p className="tooltip-value">{audit.operationCentre}</p>
          </div>
        </div>

        <div className="tooltip-section">
          <label className="tooltip-label">Audit Type</label>
          <p className="tooltip-value">{audit.auditType}</p>
        </div>

        <div className="tooltip-section">
          <label className="tooltip-label">Schedule</label>
          <p className="tooltip-value tooltip-schedule">
            <span className="schedule-time">
              {formatDateTime(new Date(audit.startDateTime))}
            </span>
            <span className="schedule-separator">→</span>
            <span className="schedule-time">
              {formatDateTime(new Date(audit.endDateTime))}
            </span>
          </p>
        </div>

        {audit.findings !== undefined && audit.findings > 0 && (
          <div className="tooltip-section">
            <label className="tooltip-label">Findings</label>
            <p className="tooltip-value">
              <span className="findings-count">{audit.findings}</span>
              {audit.findings === 1 ? ' finding' : ' findings'}
            </p>
          </div>
        )}
      </div>

      {/* Arrow */}
      <div className="tooltip-arrow"></div>
    </div>
  );
}

export default AuditTooltip;
