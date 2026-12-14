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
