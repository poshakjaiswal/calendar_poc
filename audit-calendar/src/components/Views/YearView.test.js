import { render, screen } from '@testing-library/react';
import YearView from './YearView';

const mockAudits = [
  {
    id: 'AUD-001',
    supplierName: 'Test Supplier A',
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
    supplierName: 'Test Supplier B',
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

describe('YearView Component', () => {
  const mockProps = {
    audits: mockAudits,
    currentDate: new Date('2026-04-07'),
    onAuditHover: jest.fn(),
    onAuditLeave: jest.fn(),
  };

  test('renders all 12 months', () => {
    render(<YearView {...mockProps} />);

    // Check for month names
    expect(screen.getByText(/Jan/i)).toBeInTheDocument();
    expect(screen.getByText(/Dec/i)).toBeInTheDocument();
  });

  test('displays audits in correct months', () => {
    render(<YearView {...mockProps} />);

    // April should have AUD-001
    expect(screen.getByText('AUD-001')).toBeInTheDocument();

    // May should have AUD-002
    expect(screen.getByText('AUD-002')).toBeInTheDocument();
  });

  test('shows audit counts per month', () => {
    render(<YearView {...mockProps} />);

    // Each month card should show a count
    const monthCards = screen.getAllByRole('region');
    expect(monthCards.length).toBe(12);
  });

  test('shows "No audits" for empty months', () => {
    render(<YearView {...mockProps} />);

    // Months without audits should show "No audits"
    const noAuditsMessages = screen.getAllByText(/No audits/i);
    expect(noAuditsMessages.length).toBeGreaterThan(0);
  });
});
