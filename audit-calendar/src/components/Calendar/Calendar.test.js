import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calendar from './Calendar';

// Mock the audit service
jest.mock('../../services/auditService', () => ({
  fetchAudits: jest.fn(() => Promise.resolve([
    {
      id: 'AUD-001',
      supplierName: 'Test Supplier',
      sqeName: 'Test SQE',
      status: 'Completed',
      region: 'APAC',
      operationCentre: 'Bangalore',
      startDateTime: '2026-04-15T09:00:00',
      endDateTime: '2026-04-15T17:00:00',
      auditType: 'Process Audit',
      findings: 0,
    },
  ])),
  fetchFilterOptions: jest.fn(() => Promise.resolve({
    sqeNames: ['Test SQE'],
    regions: ['APAC'],
    operationCentres: ['Bangalore'],
    supplierNames: ['Test Supplier'],
    statuses: ['Completed'],
  })),
}));

describe('Calendar Component', () => {
  test('renders loading state initially', () => {
    render(<Calendar />);
    expect(screen.getByText(/Loading audits/i)).toBeInTheDocument();
  });

  test('renders calendar after loading', async () => {
    render(<Calendar />);

    await waitFor(() => {
      expect(screen.queryByText(/Loading audits/i)).not.toBeInTheDocument();
    });

    // Should show view switcher
    expect(screen.getByRole('tablist', { name: /calendar view/i })).toBeInTheDocument();
  });

  test('switches between views', async () => {
    render(<Calendar />);

    await waitFor(() => {
      expect(screen.queryByText(/Loading audits/i)).not.toBeInTheDocument();
    });

    // Click Year view button
    const yearButton = screen.getByRole('tab', { name: /year view/i });
    fireEvent.click(yearButton);

    // Year view should be active
    expect(yearButton).toHaveAttribute('aria-selected', 'true');
  });

  test('displays audits in month view', async () => {
    render(<Calendar />);

    await waitFor(() => {
      expect(screen.getByText('AUD-001')).toBeInTheDocument();
    });
  });

  test('filters audits by search', async () => {
    const user = userEvent.setup();
    render(<Calendar />);

    await waitFor(() => {
      expect(screen.queryByText(/Loading audits/i)).not.toBeInTheDocument();
    });

    // Type in search box
    const searchInput = screen.getByLabelText(/search audits/i);
    await user.type(searchInput, 'AUD-001');

    // Should show the filtered audit
    expect(screen.getByText('AUD-001')).toBeInTheDocument();
  });
});
