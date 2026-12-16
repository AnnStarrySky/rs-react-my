# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Session 1: setup

### What I did

- Created my repository from the `rs-react-setup` template with "Include all branches".
- Created the working branch `functional-components_AnnStarrySky` from `functional-components`.
- Read `docs/TASK.md` and the starter README.
- Installed dependencies with `pnpm install` (the template enforces pnpm).

### What I checked

- `pnpm lint`, `pnpm format`, `pnpm test` and `pnpm build` all pass on the clean template.
- `tsconfig` has `"strict": true`.
- The Husky pre-commit hook runs `verify:harness`, `lint` and `format`. I committed a file with an unused variable on purpose, and the hook blocked the commit. I removed the file afterwards.

### What I learned

- Vite, React, TypeScript, Oxlint, Oxfmt, Husky and Vitest are already configured in the template, so Feature 1 is mostly verification.
- Corepack on Windows needs administrator rights to run `corepack enable`.

### Decisions

- None yet.

### Next

- Feature 2: define the types and plan the component structure (SearchBar, units selector, results area).

## 2026-12-14 — Session 2: Feature 2 (search form)

### What I did

- Added `SearchBar` with a controlled city input (`useState`) and a units selector (`metric` / `imperial`).
- Lifted the search query into `App` so the results area can use it later.
- Split the layout into a search area and a results area.
- Added a temporary line in the results area to check that the query reaches `App`. It will be replaced in Feature 3.
- Connected the repository to Vercel and set the production branch to my working branch.

### Decisions

- The value from `<select>` is a `string`, but the state accepts only `Units`. I used a type guard `isUnits` instead of `any` or a type cast, because it keeps the types honest and `any` is penalized.
- The search query lives in `App`, not in `SearchBar`, because the fetch in Feature 3 and the saved locations in Feature 4 need it.
- `FormEvent` is deprecated in current React types, so I used `SubmitEvent`.
- Deploy platform: Vercel, because it connects to GitHub and deploys on every push.

### What I learned

- A controlled input: the value is stored in state, and `onChange` updates it on every keystroke.
- `metric` means °C, `imperial` means °F.

### Next

- A behavior test for the search form, then Feature 3 (fetching weather, loading and error states).

## 2026-12-15 — Session 3: SearchBar tests

### What I did

- Added three `SearchBar` tests: submitting a city calls `onSearch` with the city and default units, an empty city does not call `onSearch`, and a selected unit is passed to `onSearch`.
- Ran `pnpm coverage` and used the report to find untested lines. The units `<select>` handler was not covered, so I added the third test for it.

### Decisions

- I used `fireEvent` from React Testing Library instead of `userEvent`, because it needs no extra package and is enough for a simple form. The downside is that `fireEvent` dispatches a single event, while `userEvent` repeats the whole sequence a real user produces (focus, key presses). For a more complex form, `userEvent` would be more reliable.
- The tests find elements by label and role, the way a user sees the page, so they do not depend on the component's internals.
- I use GitHub Copilot Free as the coaching assistant and turned off inline suggestions, so that I write the code myself.

### Next

- Feature 3: fetching weather, loading and error states.

## 2026-12-15 — Session 4: fetching weather (Features 3 and 6)

### What I did

- Added `src/api/openMeteo.ts`: `geocodeCity` (city to coordinates) and `fetchCurrentWeather` (coordinates to temperature and weather code).
- Added `src/weather.ts`: weather code descriptions and Celsius to Fahrenheit conversion.
- Added `WeatherResults`: it runs the requests in `useEffect` and shows loading, error and success states.
- Replaced the temporary line in `App` with `WeatherResults`.
- Added tests for `WeatherResults` (loading, success, error, aborting the old request) and for temperature conversion.

### Decisions

- Units: I always request Celsius and convert to Fahrenheit only for display, because `tempC` in `SavedLocation` is named in Celsius.
- API calls live in a separate module, so tests can mock them with one `vi.mock`.
- The request stays inside `WeatherResults`, not in a custom hook. It is used in one place now. I will revisit this in Feature 4.
- Each submit creates a new `query` object and starts a new request. The cleanup function aborts the old request, so a stale response never updates the state.
- The linter flagged `setState` in the effect. I store the result together with its query and treat a result for another query as loading.
- I used `<output>` instead of `role="status"`, as the linter suggested.
- Tests: I test only what the user sees and the rule that old requests are aborted. I skip fallback texts and call arguments, because they are implementation details.

### What I learned

- `fetch` does not throw on HTTP errors, so I check `response.ok` myself.
- An `AbortController` aborted in the effect cleanup cancels an outdated request.

### Next

- Feature 4: saved locations.
