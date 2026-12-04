import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard';

test('shows an out-of-stock status when the product is unavailable', () => {
  render(
    <ProductCard
      name="Wireless Earbuds"
      price={89000}
      rating={4.5}
      inStock={false}
    />
  );

  expect(screen.getByText('Out of Stock')).toBeInTheDocument();
});
