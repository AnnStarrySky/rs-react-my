# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Session 1: router, mode, URL schema

### Decisions

- **Router:** React Router v8 (`react-router` package).
  Why: the most common React router, many examples and docs.
  TanStack Router has stronger TypeScript typing for URL params,
  but that is extra complexity this task does not need.

- **Mode:** Declarative (`BrowserRouter` + `<Routes>`/`<Route>`).
  Why: in Declarative the router only shows the right page for the URL.
  I load data myself with `fetch` + `useEffect` + `useState`.
  Data mode is shorter (the router loads data with `loader`, shows loading
  and errors by itself), but then I use ready-made things and do not
  understand how loading works. In Declarative I write it myself:
  loading, errors, AbortController for race conditions. For a learning
  task this is better — I understand every step and can explain it.
  Also Declarative + TanStack Query later = one data layer, no conflict.

- **AI neutrality:** assistant showed Declarative vs Data neutrally;
  I chose Declarative myself.

- **URL schema:** path param for detail, query params for page and search.
  - List: `/character?page=1`
  - Search: `/character?page=1&search=rick`
  - Detail: `/character/:id?page=2&search=rick`
  - About: `/about`
  - Unknown route: 404

  Why:
  - The task says the detail is a "route with a param" and is "rendered via Outlet".
    So the detail is `/character/:id` — a nested route with a path param.
  - Each character has its own URL, because we want to open and share it.
  - Page and search are settings for the list, not a character. So they live in query.
    They stay in the URL when you open or close the detail.

- **Route structure:** nested routes.
  - `Layout` has an `<Outlet />` for pages.
  - `CharacterListPage` has its own `<Outlet />` for the detail (`:id` child route).
  - So list and detail render side by side.
  - Page + search are carried in the URL when opening/closing detail
    via `useSearchParams`.

### Done

- Installed `react-router` v8.
- Built the router: `Layout` with `<Outlet />`, nested routes,
  `CharacterListPage` with its own `<Outlet />` for the detail.
- Placeholder pages: `CharacterListPage`, `CharacterDetailPage`,
  `AboutPage`, `NotFoundPage`.
- Updated the `App` test: renders `<App />` in `MemoryRouter`
  at `/character?page=1` and checks the "Character List" heading.
- Added types and API functions for Rick & Morty API (`fetch` + `useEffect`).

### Next

- `CharacterListPage`: load characters (`useCharacters` hook), pagination,
  search, loading / error states.

## 2026-12-22 — Session 2: list, pagination

### Done

- `CharacterListPage`: loads characters via `useCharacters` hook
  (`fetch` + `AbortController` for race conditions).
- `CharacterListPage`: shows loading / error / list.
- `CharacterListPage`: pagination — Prev / Next buttons, disabled on edges,
  page + search preserved in URL.
- Extracted `Pagination`, `CharacterList` components and `usePageParam`,
  `useCharacters` hooks.

### Next

- Search (submit form, resets `page` to 1, keeps `search` in URL).
