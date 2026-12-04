import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the product card challenge example', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Product Card Challenge' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Wireless Earbuds' })).toBeInTheDocument();
  expect(screen.getByText('₩89,000')).toBeInTheDocument();
  expect(screen.getByText('4.5 / 5 stars')).toBeInTheDocument();
  expect(screen.getByText('In Stock')).toBeInTheDocument();
});
