import { render, screen, fireEvent } from '@testing-library/react';
import FiltersPanel from './FiltersPanel';

describe('FiltersPanel Component', () => {
  const mockProps = {
    filters: {
      sqeName: [],
      region: [],
      operationCentre: [],
      supplierName: [],
      status: [],
      searchText: '',
    },
    filterOptions: {
      sqeNames: ['John Doe', 'Jane Smith'],
      regions: ['APAC', 'EU'],
      operationCentres: ['Bangalore', 'Munich'],
      supplierNames: ['Supplier A', 'Supplier B'],
      statuses: ['Completed', 'Planned'],
    },
    hasActiveFilters: false,
    activeFilterCount: 0,
    onFilterChange: jest.fn(),
    onToggleFilterValue: jest.fn(),
    onClearFilters: jest.fn(),
    onClearFilter: jest.fn(),
    onSearchChange: jest.fn(),
    totalAudits: 15,
    filteredAudits: 15,
  };

  test('renders filter panel', () => {
    render(<FiltersPanel {...mockProps} />);
    expect(screen.getByText(/Filters/i)).toBeInTheDocument();
  });

  test('displays audit count', () => {
    render(<FiltersPanel {...mockProps} />);
    expect(screen.getByText(/15 of 15 audits/i)).toBeInTheDocument();
  });

  test('handles search input', () => {
    render(<FiltersPanel {...mockProps} />);

    const searchInput = screen.getByLabelText(/search audits/i);
    fireEvent.change(searchInput, { target: { value: 'AUD-001' } });

    expect(mockProps.onSearchChange).toHaveBeenCalledWith('AUD-001');
  });

  test('shows clear all button when filters are active', () => {
    const propsWithFilters = {
      ...mockProps,
      hasActiveFilters: true,
      activeFilterCount: 2,
    };

    render(<FiltersPanel {...propsWithFilters} />);

    const clearButton = screen.getByRole('button', { name: /clear all/i });
    expect(clearButton).toBeInTheDocument();

    fireEvent.click(clearButton);
    expect(mockProps.onClearFilters).toHaveBeenCalled();
  });

  test('expands and collapses', () => {
    render(<FiltersPanel {...mockProps} />);

    const expandButton = screen.getByLabelText(/collapse filters/i);
    expect(expandButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(expandButton);
    expect(screen.getByLabelText(/expand filters/i)).toHaveAttribute('aria-expanded', 'false');
  });
});
