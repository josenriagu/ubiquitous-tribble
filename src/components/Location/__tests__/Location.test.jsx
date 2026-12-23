import { render, cleanup } from '@testing-library/react';
import Location from '../Location';

afterEach(cleanup);

describe('Test suite for Location', () => {
  it('names the time zone and how the work is done', () => {
    const { getByText, getByRole } = render(<Location />);
    expect(getByRole('heading')).toHaveTextContent('Location');
    expect(getByText('UTC+1')).toBeInTheDocument();
    expect(
      getByText('Working remotely with global teams.'),
    ).toBeInTheDocument();
  });

  it('shows the local time, with no zone label beside it', () => {
    const { getByTestId } = render(<Location />);
    expect(getByTestId('clock').textContent).toMatch(/^\d{2}:\d{2}$/);
    expect(getByTestId('clock').parentElement).toHaveTextContent(
      /^\d{2}:\d{2}$/,
    );
  });

  it('draws the map as decoration with the dot on Abuja', () => {
    const { container } = render(<Location />);
    const map = container.querySelector('svg.map');
    expect(map).toHaveAttribute('aria-hidden', 'true');
    expect(map).toHaveAttribute('viewBox', '0 0 110 42');
    expect(map.querySelector('.dots').getAttribute('d').length).toBeGreaterThan(
      10000,
    );
    ['.here', '.ping'].forEach((dot) => {
      expect(map.querySelector(dot)).toHaveAttribute('cx', '57.26');
      expect(map.querySelector(dot)).toHaveAttribute('cy', '21.73');
    });
  });
});
