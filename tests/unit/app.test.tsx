import { render, screen } from '@testing-library/react';
import { App } from '../../src/App';

describe('App', () => {
  it('renders search heading', () => {
    render(<App />);
    expect(screen.getByText('Wikipedia Search')).toBeInTheDocument();
  });
});
