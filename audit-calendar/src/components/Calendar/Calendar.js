import React, { useMemo } from 'react';
import { useCalendar } from '../../hooks/useCalendar';
import { useFilters } from '../../hooks/useFilters';
import { useTooltip } from '../../hooks/useTooltip';
import CalendarHeader from './CalendarHeader';
import FiltersPanel from '../Filters/FiltersPanel';
import YearView from '../Views/YearView';
import QuarterView from '../Views/QuarterView';
import MonthView from '../Views/MonthView';
import WeekView from '../Views/WeekView';
import ListView from '../Views/ListView';
import AuditTooltip from '../Tooltip/AuditTooltip';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import './Calendar.css';

/**
 * Calendar Component
 *
 * Main calendar container that orchestrates all sub-components.
 * Implements Outlook-inspired UX with multiple view types.
 *
 * Architecture:
 * - Uses custom hooks for state management (useCalendar, useFilters, useTooltip)
 * - Delegates rendering to view-specific components
 * - Maintains clean separation of concerns
 * - Performance-optimized with memoization
 */
function Calendar() {
  // Calendar state and actions
  const {
    audits,
    loading,
    error,
    viewType,
    currentDate,
    refresh,
    changeView,
    navigateNext,
    navigatePrevious,
    navigateToday,
    navigateToDate,
    getAuditsForDate,
    getAuditsForCurrentView,
  } = useCalendar();

  // Filter state and actions
  const {
    filters,
    filterOptions,
    hasActiveFilters,
    activeFilterCount,
    filteredAudits,
    updateFilter,
    toggleFilterValue,
    clearFilters,
    clearFilter,
    updateSearchText,
  } = useFilters(audits);

  // Tooltip state
  const tooltip = useTooltip();

  // Get audits for current view, filtered
  const visibleAudits = useMemo(() => {
    // For list view, return all filtered audits
    if (viewType === 'list') {
      return filteredAudits;
    }

    // For calendar views, filter by current view date range
    const auditsInView = getAuditsForCurrentView();

    // Apply filters
    return filteredAudits.filter(audit =>
      auditsInView.find(a => a.id === audit.id)
    );
  }, [viewType, filteredAudits, getAuditsForCurrentView]);

  /**
   * Render appropriate view component based on viewType
   */
  const renderView = () => {
    const commonProps = {
      audits: visibleAudits,
      currentDate,
      onAuditHover: tooltip.show,
      onAuditLeave: tooltip.hide,
      getAuditsForDate,
    };

    switch (viewType) {
      case 'year':
        return <YearView {...commonProps} />;

      case 'half':
        return <QuarterView {...commonProps} monthCount={6} />;

      case 'quarter':
        return <QuarterView {...commonProps} monthCount={3} />;

      case 'month':
        return <MonthView {...commonProps} />;

      case 'week':
        return <WeekView {...commonProps} />;

      case 'list':
        return (
          <ListView
            audits={visibleAudits}
            onAuditHover={tooltip.show}
            onAuditLeave={tooltip.hide}
          />
        );

      default:
        return <MonthView {...commonProps} />;
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="calendar-container">
        <LoadingSpinner message="Loading audits..." />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="calendar-container">
        <ErrorMessage message={error} onRetry={refresh} />
      </div>
    );
  }

  return (
    <div className="calendar-container">
      {/* Filters Panel */}
      <FiltersPanel
        filters={filters}
        filterOptions={filterOptions}
        hasActiveFilters={hasActiveFilters}
        activeFilterCount={activeFilterCount}
        onFilterChange={updateFilter}
        onToggleFilterValue={toggleFilterValue}
        onClearFilters={clearFilters}
        onClearFilter={clearFilter}
        onSearchChange={updateSearchText}
        totalAudits={audits.length}
        filteredAudits={filteredAudits.length}
      />

      {/* Calendar Header with navigation and view controls */}
      <CalendarHeader
        viewType={viewType}
        currentDate={currentDate}
        onViewChange={changeView}
        onNext={navigateNext}
        onPrevious={navigatePrevious}
        onToday={navigateToday}
        auditCount={visibleAudits.length}
        audits={visibleAudits}
      />

      {/* Calendar View */}
      <div className="calendar-content">
        {renderView()}
      </div>

      {/* Audit Detail Tooltip */}
      {tooltip.isVisible && tooltip.content && (
        <AuditTooltip
          audit={tooltip.content}
          position={tooltip.position}
          onClose={tooltip.hideImmediate}
        />
      )}

      {/* Empty state */}
      {visibleAudits.length === 0 && !loading && (
        <div className="calendar-empty-state">
          <div className="empty-state-icon">📅</div>
          <h3>No audits found</h3>
          <p>
            {hasActiveFilters
              ? 'Try adjusting your filters'
              : 'No audits scheduled for this period'}
          </p>
          {hasActiveFilters && (
            <button className="btn-primary" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Calendar;
