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
