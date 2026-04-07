import { renderHook, act } from '@testing-library/react';
import { useFilters } from './useFilters';

// Mock the audit service
jest.mock('../services/auditService', () => ({
  fetchFilterOptions: jest.fn(() => Promise.resolve({
    sqeNames: ['John Doe'],
    regions: ['APAC'],
    operationCentres: ['Bangalore'],
    supplierNames: ['Supplier A'],
    statuses: ['Completed'],
  })),
}));

const mockAudits = [
  {
    id: 'AUD-001',
    supplierName: 'Supplier A',
    sqeName: 'John Doe',
    status: 'Completed',
    region: 'APAC',
    operationCentre: 'Bangalore',
    startDateTime: '2026-04-15T09:00:00',
    endDateTime: '2026-04-15T17:00:00',
    auditType: 'Process Audit',
    findings: 2,
  },
  {
    id: 'AUD-002',
    supplierName: 'Supplier B',
    sqeName: 'Jane Smith',
    status: 'Planned',
    region: 'EU',
    operationCentre: 'Munich',
    startDateTime: '2026-05-20T10:00:00',
    endDateTime: '2026-05-20T16:00:00',
    auditType: 'Supplier Assessment',
    findings: 0,
  },
];

describe('useFilters Hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('initializes with empty filters', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    expect(result.current.filters.sqeName).toEqual([]);
    expect(result.current.filters.region).toEqual([]);
    expect(result.current.hasActiveFilters).toBe(false);
  });

  test('filters audits by SQE', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    act(() => {
      result.current.toggleFilterValue('sqeName', 'John Doe');
    });

    expect(result.current.filteredAudits).toHaveLength(1);
    expect(result.current.filteredAudits[0].id).toBe('AUD-001');
  });

  test('filters audits by region', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    act(() => {
      result.current.toggleFilterValue('region', 'EU');
    });

    expect(result.current.filteredAudits).toHaveLength(1);
    expect(result.current.filteredAudits[0].id).toBe('AUD-002');
  });

  test('applies text search', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    act(() => {
      result.current.updateSearchText('AUD-001');
    });

    expect(result.current.filteredAudits).toHaveLength(1);
    expect(result.current.filteredAudits[0].id).toBe('AUD-001');
  });

  test('combines multiple filters', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    act(() => {
      result.current.toggleFilterValue('region', 'APAC');
      result.current.toggleFilterValue('status', 'Completed');
    });

    expect(result.current.filteredAudits).toHaveLength(1);
    expect(result.current.filteredAudits[0].id).toBe('AUD-001');
  });

  test('clears all filters', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    act(() => {
      result.current.toggleFilterValue('region', 'APAC');
      result.current.updateSearchText('test');
    });

    expect(result.current.hasActiveFilters).toBe(true);

    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.hasActiveFilters).toBe(false);
    expect(result.current.filteredAudits).toHaveLength(2);
  });

  test('persists filters to localStorage', () => {
    const { result } = renderHook(() => useFilters(mockAudits));

    act(() => {
      result.current.toggleFilterValue('region', 'APAC');
    });

    const saved = JSON.parse(localStorage.getItem('auditCalendarFilters'));
    expect(saved.region).toContain('APAC');
  });
});
