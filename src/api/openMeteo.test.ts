import { vi } from 'vitest';
import { fetchCurrentWeather, geocodeCity } from './openMeteo';

const signal = new AbortController().signal;

function mockFetchJson(body: unknown) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(body))));
}

describe('openMeteo', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the first city found by geocoding', async () => {
    const helsinki = { name: 'Helsinki', latitude: 60.17, longitude: 24.94 };
    mockFetchJson({ results: [helsinki] });

    await expect(geocodeCity('Helsinki', signal)).resolves.toEqual(helsinki);
  });

  it('throws a readable error when the city is not found', async () => {
    mockFetchJson({});

    await expect(geocodeCity('Nowhere', signal)).rejects.toThrow('City "Nowhere" was not found.');
  });

  it('maps the current weather response', async () => {
    mockFetchJson({ current: { temperature_2m: 3.4, weather_code: 3 } });

    await expect(fetchCurrentWeather(60.17, 24.94, signal)).resolves.toEqual({
      tempC: 3.4,
      code: 3,
    });
  });
});
