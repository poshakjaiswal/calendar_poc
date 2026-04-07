import { render, screen, fireEvent } from '@testing-library/react';
import ListView from './ListView';

// Mock react-window
jest.mock('react-window', () => ({
  FixedSizeList: ({ children, itemCount }) => (
    <div data-testid="virtualized-list">
      {Array.from({ length: Math.min(itemCount, 10) }, (_, index) =>
        children({ index, style: {} })
      )}
    </div>
  ),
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

describe('ListView Component', () => {
  const mockProps = {
    audits: mockAudits,
    onAuditHover: jest.fn(),
    onAuditLeave: jest.fn(),
  };

  test('renders list view', () => {
    render(<ListView {...mockProps} />);
    expect(screen.getByRole('table', { name: /audit list/i })).toBeInTheDocument();
  });

  test('displays audit count', () => {
    render(<ListView {...mockProps} />);
    expect(screen.getByText(/Showing 2 audits/i)).toBeInTheDocument();
  });

  test('displays all audits', () => {
    render(<ListView {...mockProps} />);
    expect(screen.getByText('AUD-001')).toBeInTheDocument();
    expect(screen.getByText('AUD-002')).toBeInTheDocument();
  });

  test('has sortable columns', () => {
    render(<ListView {...mockProps} />);

    const headers = screen.getAllByRole('columnheader');
    expect(headers.length).toBeGreaterThan(0);

    // Each header should be clickable
    headers.forEach(header => {
      expect(header).toHaveAttribute('tabIndex', '0');
    });
  });

  test('sorts audits when clicking column header', () => {
    render(<ListView {...mockProps} />);

    const auditIdHeader = screen.getByRole('columnheader', { name: /audit id/i });
    fireEvent.click(auditIdHeader);

    // Should show sort indicator
    expect(auditIdHeader).toHaveClass('sorted');
  });

  test('shows empty state when no audits', () => {
    render(<ListView {...mockProps} audits={[]} />);
    expect(screen.getByText(/No audits to display/i)).toBeInTheDocument();
  });

  test('has export button', () => {
    render(<ListView {...mockProps} />);
    const exportButton = screen.getByText(/Export to Excel/i);
    expect(exportButton).toBeInTheDocument();
  });
});
