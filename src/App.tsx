import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import type { SearchQuery } from './types';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [query, setQuery] = useState<SearchQuery | null>(null);

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <section aria-label="Search">
        <SearchBar onSearch={setQuery} />
      </section>
      <section aria-label="Results">
        {query && (
          <p>
            Searching for {query.city} ({query.units})
          </p>
        )}
      </section>
    </main>
  );
}
