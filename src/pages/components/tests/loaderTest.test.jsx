import { render, screen } from '@testing-library/react';
import Loader from '../Loader';
test('shows Loading', () => {
  render(<Loader />);
  expect(screen.getByText(/Loading/i)).toBeInTheDocument();
});
