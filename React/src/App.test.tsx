import { render, screen } from '@testing-library/react';
import App from './App.tsx';

test('renders the DevExtreme DataGrid with data', async () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dx-widget')).toBeInTheDocument();
  expect(await screen.findByText('35703')).toBeInTheDocument();
});
