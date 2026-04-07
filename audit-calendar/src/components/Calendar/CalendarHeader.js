import React from 'react';
import { getMonthName } from '../../utils/dateUtils';
import { exportToExcel } from '../../services/exportService';
import './CalendarHeader.css';

/**
 * CalendarHeader Component
 *
 * Displays calendar navigation controls, view switcher, and action buttons.
 * Implements Outlook-style header with period navigation.
 */
function CalendarHeader({
  viewType,
  currentDate,
  onViewChange,
  onNext,
  onPrevious,
  onToday,
  auditCount,
  audits = [], // Add audits prop
}) {
  /**
   * Get display title based on view type and current date
   */
  const getTitle = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    switch (viewType) {
      case 'year': {
        // Calculate end month for 12-month period
        const endMonth = (month + 11) % 12;
        const endYear = year + Math.floor((month + 11) / 12);
        if (endYear > year) {
          return `${getMonthName(month)} ${year} - ${getMonthName(endMonth)} ${endYear}`;
        }
        return `${getMonthName(month)} - ${getMonthName(endMonth)} ${year}`;
      }

      case 'half': {
        // Calculate end month for 6-month period
        const endMonth = (month + 5) % 12;
        const endYear = year + Math.floor((month + 5) / 12);
        if (endYear > year) {
          return `${getMonthName(month)} ${year} - ${getMonthName(endMonth)} ${endYear}`;
        }
        return `${getMonthName(month)} - ${getMonthName(endMonth)} ${year}`;
      }

      case 'quarter': {
        // Calculate end month for 3-month period
        const endMonth = (month + 2) % 12;
        const endYear = year + Math.floor((month + 2) / 12);
        if (endYear > year) {
          return `${getMonthName(month)} ${year} - ${getMonthName(endMonth)} ${endYear}`;
        }
        return `${getMonthName(month)} - ${getMonthName(endMonth)} ${year}`;
      }

      case 'week': {
        // Calculate week start (Sunday) and end (Saturday)
        const date = new Date(currentDate);
        const day = date.getDay();
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - day);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);

        const startMonth = getMonthName(weekStart.getMonth());
        const endMonth = getMonthName(weekEnd.getMonth());
        const startYear = weekStart.getFullYear();
        const endYear = weekEnd.getFullYear();

        if (startYear !== endYear) {
          return `${startMonth} ${weekStart.getDate()}, ${startYear} - ${endMonth} ${weekEnd.getDate()}, ${endYear}`;
        } else if (weekStart.getMonth() !== weekEnd.getMonth()) {
          return `${startMonth} ${weekStart.getDate()} - ${endMonth} ${weekEnd.getDate()}, ${year}`;
        } else {
          return `${startMonth} ${weekStart.getDate()} - ${weekEnd.getDate()}, ${year}`;
        }
      }

      case 'month':
        return `${getMonthName(month)} ${year}`;

      case 'list':
        return 'All Audits';

      default:
        return '';
    }
  };

  /**
   * Handle export button click
   */
  const handleExport = () => {
    if (!audits || audits.length === 0) {
      alert('No audits to export');
      return;
    }

    const filename = `audit-calendar-${viewType}-${getTitle().replace(/\s+/g, '-').replace(/,/g, '')}`;
    exportToExcel(audits, filename);
  };

  return (
    <div className="calendar-header">
      {/* Left section: View switcher */}
      <div className="header-section header-left">
        <div className="view-switcher" role="tablist" aria-label="Calendar view">
          <button
            className={`view-btn ${viewType === 'month' ? 'active' : ''}`}
            onClick={() => onViewChange('month')}
            role="tab"
            aria-selected={viewType === 'month'}
            aria-label="Month view"
          >
            Month
          </button>
          <button
            className={`view-btn ${viewType === 'week' ? 'active' : ''}`}
            onClick={() => onViewChange('week')}
            role="tab"
            aria-selected={viewType === 'week'}
            aria-label="Week view"
          >
            Week
          </button>
          <button
            className={`view-btn ${viewType === 'quarter' ? 'active' : ''}`}
            onClick={() => onViewChange('quarter')}
            role="tab"
            aria-selected={viewType === 'quarter'}
            aria-label="Quarter view"
          >
            Quarter
          </button>
          <button
            className={`view-btn ${viewType === 'half' ? 'active' : ''}`}
            onClick={() => onViewChange('half')}
            role="tab"
            aria-selected={viewType === 'half'}
            aria-label="Half-year view"
          >
            Half Year
          </button>
          <button
            className={`view-btn ${viewType === 'year' ? 'active' : ''}`}
            onClick={() => onViewChange('year')}
            role="tab"
            aria-selected={viewType === 'year'}
            aria-label="Year view"
          >
            Year
          </button>
          <button
            className={`view-btn ${viewType === 'list' ? 'active' : ''}`}
            onClick={() => onViewChange('list')}
            role="tab"
            aria-selected={viewType === 'list'}
            aria-label="List view"
          >
            List
          </button>
        </div>
      </div>

      {/* Center section: Navigation */}
      <div className="header-section header-center">
        {viewType !== 'list' && (
          <>
            <button
              className="nav-btn btn-icon"
              onClick={onPrevious}
              aria-label="Previous period"
              title="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M10.5 3L5.5 8L10.5 13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <h2 className="header-title">{getTitle()}</h2>

            <button
              className="nav-btn btn-icon"
              onClick={onNext}
              aria-label="Next period"
              title="Next"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M5.5 3L10.5 8L5.5 13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button
              className="today-btn btn-secondary"
              onClick={onToday}
              aria-label="Go to today"
            >
              Today
            </button>
          </>
        )}

        {viewType === 'list' && (
          <h2 className="header-title">All Audits ({auditCount})</h2>
        )}
      </div>

      {/* Right section: Actions */}
      <div className="header-section header-right">
        <span className="audit-count">
          {auditCount} {auditCount === 1 ? 'audit' : 'audits'}
        </span>

        <button
          className="export-btn btn-secondary"
          onClick={handleExport}
          aria-label="Export to Excel"
          title="Export to Excel"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{ marginRight: '0.5rem' }}>
            <path d="M14 5H11V2H5V5H2V14H14V5ZM6 3H10V5H6V3ZM13 13H3V6H13V13Z"/>
            <path d="M5 8H11V9H5V8Z"/>
            <path d="M5 10H11V11H5V10Z"/>
          </svg>
          Export
        </button>
      </div>
    </div>
  );
}

export default CalendarHeader;
