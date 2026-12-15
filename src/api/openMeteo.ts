export interface GeoResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

interface GeocodingResponse {
  results?: GeoResult[];
}

export interface CurrentWeather {
  tempC: number;
  code: number;
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

const NETWORK_ERROR = 'Could not reach the weather service. Please try again.';

export async function geocodeCity(city: string, signal: AbortSignal): Promise<GeoResult> {
  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.searchParams.set('name', city);
  url.searchParams.set('count', '1');

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(NETWORK_ERROR);
  }

  const data: GeocodingResponse = await response.json();
  const first = data.results?.[0];
  if (!first) {
    throw new Error(`City "${city}" was not found.`);
  }
  return first;
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  signal: AbortSignal,
): Promise<CurrentWeather> {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set('current', 'temperature_2m,weather_code');

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(NETWORK_ERROR);
  }

  const data: ForecastResponse = await response.json();
  return { tempC: data.current.temperature_2m, code: data.current.weather_code };
}
