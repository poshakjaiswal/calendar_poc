import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchAudits, fetchFilterOptions } from '../services/auditService';
import { parseISODate, isDateInRange, addMonths, addDays } from '../utils/dateUtils';

/**
 * useCalendar Hook
 *
 * Core hook for calendar functionality.
 * Manages audit data, view state, date navigation, and filtering.
 *
 * Architecture: This hook encapsulates all calendar-related business logic,
 * keeping components focused on presentation.
 */
export function useCalendar() {
  // Data state
  const [audits, setAudits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // View state
  const [viewType, setViewType] = useState('month'); // 'year', 'half', 'quarter', 'month', 'week', 'list'
  const [currentDate, setCurrentDate] = useState(new Date());

  // Load audits on mount
  useEffect(() => {
    loadAudits();
  }, []);

  /**
   * Load audit data from service
   */
  const loadAudits = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAudits();
      setAudits(data);
    } catch (err) {
      setError(err.message || 'Failed to load audits');
      console.error('Error loading audits:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Refresh audit data
   */
  const refresh = useCallback(() => {
    loadAudits();
  }, [loadAudits]);

  /**
   * Change view type
   */
  const changeView = useCallback((type) => {
    setViewType(type);
  }, []);

  /**
   * Navigate to next period
   * For all views, move forward by 1 month to slide the viewing window
   */
  const navigateNext = useCallback(() => {
    setCurrentDate(prevDate => addMonths(prevDate, 1));
  }, []);

  /**
   * Navigate to previous period
   * For all views, move backward by 1 month to slide the viewing window
   */
  const navigatePrevious = useCallback(() => {
    setCurrentDate(prevDate => addMonths(prevDate, -1));
  }, []);

  /**
   * Navigate to today
   */
  const navigateToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  /**
   * Navigate to specific date
   */
  const navigateToDate = useCallback((date) => {
    setCurrentDate(new Date(date));
  }, []);

  /**
   * Get audits for a specific date
   */
  const getAuditsForDate = useCallback((date) => {
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);

    return audits.filter(audit => {
      const auditDate = parseISODate(audit.startDateTime);
      auditDate.setHours(0, 0, 0, 0);
      return auditDate.getTime() === targetDate.getTime();
    });
  }, [audits]);

  /**
   * Get audits for a date range
   */
  const getAuditsForRange = useCallback((startDate, endDate) => {
    return audits.filter(audit => {
      const auditDate = parseISODate(audit.startDateTime);
      return isDateInRange(auditDate, startDate, endDate);
    });
  }, [audits]);

  /**
   * Get audits for current view period
   */
  const getAuditsForCurrentView = useCallback(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    let startDate, endDate;

    switch (viewType) {
      case 'year':
        // 12 months starting from current month
        startDate = new Date(year, month, 1);
        endDate = addMonths(startDate, 12);
        endDate.setDate(0); // Last day of previous month
        endDate.setHours(23, 59, 59);
        break;
      case 'half':
        // 6 months starting from current month
        startDate = new Date(year, month, 1);
        endDate = addMonths(startDate, 6);
        endDate.setDate(0); // Last day of previous month
        endDate.setHours(23, 59, 59);
        break;
      case 'quarter':
        // 3 months starting from current month
        startDate = new Date(year, month, 1);
        endDate = addMonths(startDate, 3);
        endDate.setDate(0); // Last day of previous month
        endDate.setHours(23, 59, 59);
        break;
      case 'week':
        // Week starting from Sunday
        const day = currentDate.getDay();
        startDate = new Date(currentDate);
        startDate.setDate(currentDate.getDate() - day);
        startDate.setHours(0, 0, 0, 0);
        endDate = addDays(startDate, 6);
        endDate.setHours(23, 59, 59);
        break;
      case 'month':
      case 'list':
      default:
        startDate = new Date(year, month, 1);
        endDate = new Date(year, month + 1, 0, 23, 59, 59);
        break;
    }

    return getAuditsForRange(startDate, endDate);
  }, [currentDate, viewType, getAuditsForRange]);

  return {
    // Data
    audits,
    loading,
    error,

    // View state
    viewType,
    currentDate,

    // Actions
    refresh,
    changeView,
    navigateNext,
    navigatePrevious,
    navigateToday,
    navigateToDate,

    // Data getters
    getAuditsForDate,
    getAuditsForRange,
    getAuditsForCurrentView,
  };
}
