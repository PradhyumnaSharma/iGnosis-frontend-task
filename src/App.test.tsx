import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Listings Manager', () => {
  test('renders the app title', () => {
    render(<App />);
    expect(screen.getByText('Listings Manager')).toBeInTheDocument();
  });

  test('searches for products', async () => {
    render(<App />);
    const searchInput = screen.getByLabelText('Search products');
    
    await userEvent.type(searchInput, 'Wireless');
    
    await waitFor(() => {
      expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
    });
  });

  test('toggles dark mode', async () => {
    render(<App />);
    const themeToggle = screen.getByLabelText(/switch to dark mode/i);
    
    await userEvent.click(themeToggle);
    
    // Check if dark mode classes are applied
    expect(document.querySelector('.bg-gradient-to-br.from-slate-900')).toBeInTheDocument();
  });
});