import React, { useState } from 'react';
import './FiltersPanel.css';

/**
 * FiltersPanel Component
 *
 * Provides multi-select filters and search functionality.
 * Implements collapsible panel with filter chips and counts.
 *
 * Architecture: Controlled component that receives filter state and callbacks from parent.
 */
function FiltersPanel({
  filters,
  filterOptions,
  hasActiveFilters,
  activeFilterCount,
  onFilterChange,
  onToggleFilterValue,
  onClearFilters,
  onClearFilter,
  onSearchChange,
  totalAudits,
  filteredAudits,
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  /**
   * Render multi-select dropdown with checkboxes
   */
  const renderMultiSelect = (label, filterKey, options) => {
    const selectedValues = filters[filterKey] || [];
    const isOpen = false; // Controlled in real implementation

    return (
      <div className="filter-group">
        <div className="multi-select">
          {/* Dropdown with checkboxes */}
          <details className="multi-select-dropdown">
            <summary className="dropdown-summary">
              <span className="filter-label-inline">{label}:</span>
              <span className="multi-select-text">
                {selectedValues.length === 0
                  ? `All`
                  : `${selectedValues.length} selected`}
              </span>
              <svg className="dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </summary>
            <div className="dropdown-content">
              {selectedValues.length > 0 && (
                <div className="dropdown-header">
                  <button
                    className="clear-filter-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClearFilter(filterKey);
                    }}
                  >
                    Clear all
                  </button>
                </div>
              )}
              {options.length === 0 ? (
                <div className="dropdown-empty">No options available</div>
              ) : (
                options.map(option => (
                  <label key={option} className="dropdown-option">
                    <input
                      type="checkbox"
                      checked={selectedValues.includes(option)}
                      onChange={() => onToggleFilterValue(filterKey, option)}
                    />
                    <span>{option}</span>
                  </label>
                ))
              )}
            </div>
          </details>

          {/* Selected chips - shown below dropdown */}
          {selectedValues.length > 0 && (
            <div className="filter-chips-below">
              {selectedValues.map(value => (
                <div key={value} className="filter-chip-small">
                  <span className="chip-text">{value}</span>
                  <button
                    className="chip-remove"
                    onClick={() => onToggleFilterValue(filterKey, value)}
                    aria-label={`Remove ${value}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`filters-panel ${isExpanded ? 'expanded' : 'collapsed'}`}>
      {/* Panel Header */}
      <div className="filters-header">
        <div className="filters-title-section">
          <button
            className="expand-toggle btn-icon"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Collapse filters' : 'Expand filters'}
            aria-expanded={isExpanded}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              {isExpanded ? (
                <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              ) : (
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
          </button>
          <h3 className="filters-title">
            Filters
            {activeFilterCount > 0 && (
              <span className="filter-count-badge">{activeFilterCount}</span>
            )}
          </h3>
        </div>

        <div className="filters-actions">
          <span className="result-count">
            {filteredAudits} of {totalAudits} audits
          </span>
          {hasActiveFilters && (
            <button
              className="clear-all-btn btn-secondary"
              onClick={onClearFilters}
              aria-label="Clear all filters"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Panel Content */}
      {isExpanded && (
        <div className="filters-content">
          {/* Filter Groups - all inline with chips below */}
          <div className="filter-groups">
            {/* Search */}
            <div className="filter-group search-group">
              <div className="search-input-wrapper-compact">
                <label htmlFor="audit-search" className="filter-label-inline">
                  Search:
                </label>
                <div className="search-field-wrapper">
                  <svg className="search-icon" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                  </svg>
                  <input
                    id="audit-search"
                    type="text"
                    className="search-input-compact"
                    placeholder="Search..."
                    value={filters.searchText || ''}
                    onChange={(e) => onSearchChange(e.target.value)}
                    aria-label="Search audits"
                  />
                  {filters.searchText && (
                    <button
                      className="clear-search-btn btn-icon"
                      onClick={() => onSearchChange('')}
                      aria-label="Clear search"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>

            {renderMultiSelect('SQE', 'sqeName', filterOptions.sqeNames)}
            {renderMultiSelect('Region', 'region', filterOptions.regions)}
            {renderMultiSelect('Operation Centre', 'operationCentre', filterOptions.operationCentres)}
            {renderMultiSelect('Supplier', 'supplierName', filterOptions.supplierNames)}
            {renderMultiSelect('Status', 'status', filterOptions.statuses)}
          </div>
        </div>
      )}
    </div>
  );
}

export default FiltersPanel;
