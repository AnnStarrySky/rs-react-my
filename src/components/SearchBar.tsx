import { useState } from 'react';
import type { SubmitEvent } from 'react';
import type { SearchQuery, Units } from '../types';

interface SearchBarProps {
  onSearch: (query: SearchQuery) => void;
}

function isUnits(value: string): value is Units {
  return value === 'metric' || value === 'imperial';
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = city.trim();
    if (trimmed) {
      onSearch({ city: trimmed, units });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        City
        <input type="text" value={city} onChange={(event) => setCity(event.target.value)} />
      </label>
      <label>
        Units
        <select
          value={units}
          onChange={(event) => {
            if (isUnits(event.target.value)) {
              setUnits(event.target.value);
            }
          }}
        >
          <option value="metric">Metric (°C)</option>
          <option value="imperial">Imperial (°F)</option>
        </select>
      </label>
      <button type="submit">Search</button>
    </form>
  );
}
