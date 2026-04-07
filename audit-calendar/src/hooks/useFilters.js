import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchFilterOptions } from '../services/auditService';

/**
 * useFilters Hook
 *
 * Manages filter state and filtering logic for audits.
 * Supports multi-select filters and text search.
 *
 * Architecture: Separates filtering concerns from calendar logic,
 * with persistent state (localStorage) for better UX.
 */
export function useFilters(audits) {
  // Filter options from backend
  const [filterOptions, setFilterOptions] = useState({
    sqeNames: [],
    regions: [],
    operationCentres: [],
    supplierNames: [],
    statuses: [],
  });

  // Active filters
  const [filters, setFilters] = useState(() => {
    // Load from localStorage for persistence
    const saved = localStorage.getItem('auditCalendarFilters');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved filters:', e);
      }
    }
    return {
      sqeName: [],
      region: [],
      operationCentre: [],
      supplierName: [],
      status: [],
      searchText: '',
    };
  });

  // Load filter options on mount
  useEffect(() => {
    loadFilterOptions();
  }, []);

  // Persist filters to localStorage
  useEffect(() => {
    localStorage.setItem('auditCalendarFilters', JSON.stringify(filters));
  }, [filters]);

  /**
   * Load available filter options
   */
  const loadFilterOptions = useCallback(async () => {
    try {
      const options = await fetchFilterOptions();
      setFilterOptions(options);
    } catch (error) {
      console.error('Failed to load filter options:', error);
    }
  }, []);

  /**
   * Update a specific filter
   */
  const updateFilter = useCallback((filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value,
    }));
  }, []);

  /**
   * Add value to multi-select filter
   */
  const addFilterValue = useCallback((filterName, value) => {
    setFilters(prev => {
      const currentValues = prev[filterName] || [];
      if (currentValues.includes(value)) {
        return prev; // Already exists
      }
      return {
        ...prev,
        [filterName]: [...currentValues, value],
      };
    });
  }, []);

  /**
   * Remove value from multi-select filter
   */
  const removeFilterValue = useCallback((filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: (prev[filterName] || []).filter(v => v !== value),
    }));
  }, []);

  /**
   * Toggle a filter value (add if not present, remove if present)
   */
  const toggleFilterValue = useCallback((filterName, value) => {
    setFilters(prev => {
      const currentValues = prev[filterName] || [];
      const isSelected = currentValues.includes(value);

      return {
        ...prev,
        [filterName]: isSelected
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value],
      };
    });
  }, []);

  /**
   * Clear all filters
   */
  const clearFilters = useCallback(() => {
    setFilters({
      sqeName: [],
      region: [],
      operationCentre: [],
      supplierName: [],
      status: [],
      searchText: '',
    });
  }, []);

  /**
   * Clear a specific filter
   */
  const clearFilter = useCallback((filterName) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: Array.isArray(prev[filterName]) ? [] : '',
    }));
  }, []);

  /**
   * Update search text
   */
  const updateSearchText = useCallback((text) => {
    setFilters(prev => ({
      ...prev,
      searchText: text,
    }));
  }, []);

  /**
   * Check if any filters are active
   */
  const hasActiveFilters = useMemo(() => {
    return (
      filters.sqeName.length > 0 ||
      filters.region.length > 0 ||
      filters.operationCentre.length > 0 ||
      filters.supplierName.length > 0 ||
      filters.status.length > 0 ||
      filters.searchText.trim() !== ''
    );
  }, [filters]);

  /**
   * Apply filters to audit list
   * Performs client-side filtering with multi-select and text search
   */
  const filteredAudits = useMemo(() => {
    let result = [...audits];

    // Apply multi-select filters
    if (filters.sqeName.length > 0) {
      result = result.filter(audit => filters.sqeName.includes(audit.sqeName));
    }

    if (filters.region.length > 0) {
      result = result.filter(audit => filters.region.includes(audit.region));
    }

    if (filters.operationCentre.length > 0) {
      result = result.filter(audit =>
        filters.operationCentre.includes(audit.operationCentre)
      );
    }

    if (filters.supplierName.length > 0) {
      result = result.filter(audit =>
        filters.supplierName.includes(audit.supplierName)
      );
    }

    if (filters.status.length > 0) {
      result = result.filter(audit => filters.status.includes(audit.status));
    }

    // Apply text search (searches across multiple fields)
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase().trim();
      result = result.filter(audit => {
        return (
          audit.id.toLowerCase().includes(searchLower) ||
          audit.supplierName.toLowerCase().includes(searchLower) ||
          audit.sqeName.toLowerCase().includes(searchLower) ||
          audit.region.toLowerCase().includes(searchLower) ||
          audit.operationCentre.toLowerCase().includes(searchLower) ||
          audit.status.toLowerCase().includes(searchLower) ||
          audit.auditType.toLowerCase().includes(searchLower)
        );
      });
    }

    return result;
  }, [audits, filters]);

  /**
   * Get count of active filters
   */
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.sqeName.length > 0) count += filters.sqeName.length;
    if (filters.region.length > 0) count += filters.region.length;
    if (filters.operationCentre.length > 0) count += filters.operationCentre.length;
    if (filters.supplierName.length > 0) count += filters.supplierName.length;
    if (filters.status.length > 0) count += filters.status.length;
    if (filters.searchText.trim()) count += 1;
    return count;
  }, [filters]);

  return {
    // Filter state
    filters,
    filterOptions,
    hasActiveFilters,
    activeFilterCount,

    // Filtered data
    filteredAudits,

    // Actions
    updateFilter,
    addFilterValue,
    removeFilterValue,
    toggleFilterValue,
    clearFilters,
    clearFilter,
    updateSearchText,
  };
}
