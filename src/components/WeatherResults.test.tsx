import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { fetchCurrentWeather, geocodeCity } from '../api/openMeteo';
import type { SearchQuery } from '../types';
import { WeatherResults } from './WeatherResults';

vi.mock('../api/openMeteo');

const query: SearchQuery = { city: 'Helsinki', units: 'metric' };
const helsinki = { name: 'Helsinki', latitude: 60.17, longitude: 24.94 };

describe('WeatherResults', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('shows a loading message while the request is pending', () => {
    vi.mocked(geocodeCity).mockReturnValue(new Promise(() => {}));

    render(<WeatherResults query={query} />);

    expect(screen.getByText(/loading/iu)).toBeInTheDocument();
  });

  it('shows the weather and hides the loading message on success', async () => {
    vi.mocked(geocodeCity).mockResolvedValue(helsinki);
    vi.mocked(fetchCurrentWeather).mockResolvedValue({ tempC: 3.4, code: 3 });

    render(<WeatherResults query={query} />);

    expect(await screen.findByRole('heading', { name: 'Helsinki' })).toBeInTheDocument();
    expect(screen.getByText('3°C')).toBeInTheDocument();
    expect(screen.getByText('Overcast')).toBeInTheDocument();
    expect(screen.queryByText(/loading/iu)).not.toBeInTheDocument();
  });

  it('shows the error message when the request fails', async () => {
    vi.mocked(geocodeCity).mockRejectedValue(new Error('City "Nowhere" was not found.'));

    render(<WeatherResults query={{ city: 'Nowhere', units: 'metric' }} />);

    expect(await screen.findByRole('alert')).toHaveTextContent('City "Nowhere" was not found.');
  });

  it('aborts the previous request when a new search starts', () => {
    let firstSignal: AbortSignal | undefined;
    vi.mocked(geocodeCity).mockImplementation((_city, signal) => {
      firstSignal ??= signal;
      return new Promise(() => {});
    });

    const { rerender } = render(<WeatherResults query={query} />);
    rerender(<WeatherResults query={{ ...query }} />);

    expect(firstSignal?.aborted).toBe(true);
  });
});
