# My Todo (React Context)

A small todo list that shows how far React's own tools go: `useReducer` for the logic, Context to share it, no state library. Tasks are kept in the browser's localStorage; there is no backend.

Add, edit, complete and delete tasks (with undo), filter them, clear completed ones, and switch between light and dark themes. Everything works from the keyboard: Enter saves an edit, Escape cancels it.

Live: https://todo0021.netlify.app

## Setup

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

There are no environment variables.

| Script | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the build |
| `npm run lint` | ESLint |
| `npm test` | Vitest and Testing Library |

## How it fits together

```
src/
  contexts/
    todoReducer.js    every state change, as a pure function
    todoContext.js    the two contexts and their hooks
    TodoProvider.jsx  runs the reducer, saves to localStorage, listens to other tabs
  lib/todoStorage.js  reading, checking and writing saved tasks
  hooks/              filter (in the URL) and theme
  components/         the screen
tests/
```

- **Two contexts.** `useTodoActions()` never changes, so components that only dispatch do not re-render with the list. `useTodoState()` is for components that show it.
- **Load first, then save.** Saved tasks are read while the state is created. Reading them in an effect would let the first, empty render overwrite them.
- **Derived values are not stored.** The filtered list and the count are worked out from `todos` on each render.

## Saved data

| Key | Holds |
|---|---|
| `todos` | `[{ id, todo, completed }]`, the same format as the first version of the app |
| `todos:backup` | The original text, if something in `todos` could not be read |
| `my-store-app:theme` | `light` or `dark`; the system setting is used until you choose |
