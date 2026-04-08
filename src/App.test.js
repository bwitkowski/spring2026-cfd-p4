import { render, screen } from '@testing-library/react';
import App from './App';

test('renders baseball stat manager heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/baseball stat manager/i);
  expect(headingElement).toBeInTheDocument();
});
