# Frontend Interview Challenge (CodeSandbox-friendly)

**Goal:** Build a small, real‑world-ish feature in a realistic environment. You must use **npm or yarn** to install at least one dependency during the exercise.

## What you'll build
A searchable, paginated user directory with the ability to mark users as "favorite".

### Requirements (Core)
1. Render a list of users from `/api/users?page=1&query=` (mocked by MSW).
2. Add a search input with **debounced** querying (300–500ms).
3. Implement **pagination** (Prev/Next) with disabled states at edges.
4. Show **loading** and **error** states.
5. Ensure basic **accessibility**: label your inputs, keyboard focus visible, buttons have aria‑labels where appropriate.
6. Add a simple **test** that verifies search updates the list.

### Requirements (Stretch)
7. Cache the last 5 queries client‑side (in memory) to avoid re‑fetching.
8. Allow marking/unmarking a user as **favorite** with optimistic UI (no server persistence needed).

### Done when
- All Core requirements are implemented.
- `npm test` (or `yarn test`) passes.
- You installed at least one dependency (e.g., `lodash.debounce` or a11y helpers).

## Getting started (CodeSandbox Projects)
1. Create a new **CodeSandbox Project** and choose **Import** → upload this folder (or connect a Git repo).
2. In the terminal, run either:
   ```bash
   yarn
   yarn dev
   # or
   npm install
   npm run dev
   ```
3. A dev server will start. The mock API is provided by **MSW** (starts automatically in dev).

## Commands
```bash
yarn dev          # start app
yarn test         # run tests (vitest + RTL)
yarn build        # production build
yarn lint         # eslint (basic)
```

## Hints
- The mock API supports query & pagination. Look in `src/mocks/handlers.js`.
- Use `lodash.debounce` for search (remember to install it!).
- Manage state cleanly; avoid prop drilling if it hurts readability.
- Keep components small and testable.
