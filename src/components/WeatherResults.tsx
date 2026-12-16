import { useEffect, useState } from 'react';
import { fetchCurrentWeather, geocodeCity } from '../api/openMeteo';
import type { CurrentWeather } from '../api/openMeteo';
import type { SearchQuery } from '../types';
import { describeWeatherCode, formatTemperature } from '../weather';

type FetchResult =
  | { query: SearchQuery; status: 'error'; message: string }
  | { query: SearchQuery; status: 'success'; name: string; weather: CurrentWeather };

interface WeatherResultsProps {
  query: SearchQuery;
}

export function WeatherResults({ query }: WeatherResultsProps) {
  const [result, setResult] = useState<FetchResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const place = await geocodeCity(query.city, controller.signal);
        const weather = await fetchCurrentWeather(
          place.latitude,
          place.longitude,
          controller.signal,
        );
        setResult({ query, status: 'success', name: place.name, weather });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        setResult({
          query,
          status: 'error',
          message: error instanceof Error ? error.message : 'Something went wrong.',
        });
      }
    }

    void load();

    return () => controller.abort();
  }, [query]);

  if (result === null || result.query !== query) {
    return <output>Loading…</output>;
  }

  if (result.status === 'error') {
    return <p role="alert">{result.message}</p>;
  }

  return (
    <article>
      <h2>{result.name}</h2>
      <p>{formatTemperature(result.weather.tempC, query.units)}</p>
      <p>{describeWeatherCode(result.weather.code)}</p>
    </article>
  );
}
