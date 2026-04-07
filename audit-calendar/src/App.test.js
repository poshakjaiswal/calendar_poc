import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders app header', () => {
    render(<App />);
    const headerElement = screen.getByText(/Audit Calendar/i);
    expect(headerElement).toBeInTheDocument();
  });

  test('renders calendar component', () => {
    render(<App />);
    // Calendar should be present in the DOM
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
