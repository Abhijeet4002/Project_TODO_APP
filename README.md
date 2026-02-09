# Todo App

A React-based todo list application with full CRUD functionality, localStorage persistence, dark mode, and a polished UI.


## Approach

I built this as a **single-page React application** using Vite for fast development and HMR.

**Architecture decisions:**

1. **Component-based structure** — Each UI concern is a separate component (`AddTodo`, `TodoItem`, `TodoList`, `FilterBar`, `ThemeToggle`, `SaveToast`). The root `App.jsx` holds all state and passes callbacks down as props.

2. **localStorage for persistence** — Todos and the theme preference are saved to `localStorage` via `useEffect` hooks, so everything survives page refreshes with zero backend needed.

3. **Vanilla CSS with custom properties** — Instead of a CSS framework, I used CSS custom properties (`--bg`, `--text`, `--accent`, etc.) to implement a theming system. Swapping `data-theme="dark"` on `<html>` toggles the entire color palette instantly.

4. **SVG icon system** — All icons are inline SVG components in a single `Icons.jsx` file. They inherit `currentColor`, so they automatically adapt to both light and dark themes without any icon library dependency.

5. **Performance** — State updaters are wrapped in `useCallback` to prevent unnecessary re-renders. IDs are generated via `crypto.randomUUID()` for uniqueness.

6. **Edit restrictions** — Only active (incomplete) tasks can be edited, preventing accidental modifications to completed work.

---

## Tech Stack

- **React 18** — component-based UI
- **Vite** — fast dev server & build
- **CSS3** — custom properties, transitions, animations, dark mode
- **localStorage** — data persistence across page refreshes

## Features

- Add, toggle, edit (double-click), and delete todos
- Persist todos in `localStorage`
- Filter by All / Active / Completed
- Clear all completed todos
- "X items left" counter
- Dark mode toggle (persisted)
- Keyboard support — Enter to add/save, Escape to cancel edit
- Animations on add/delete
- Responsive design (mobile-friendly)

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server (opens http://localhost:3000)
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
    main.jsx                # React entry point
    App.jsx                 # Root component — state, localStorage, CRUD
    index.css               # Global styles + themes

    components/
        AddTodo.jsx         # Text input + Add button
        TodoList.jsx        # Renders list of TodoItems
        TodoItem.jsx        # Single todo — toggle, edit, delete
        FilterBar.jsx       # All / Active / Completed tabs
        ThemeToggle.jsx     # Light / Dark mode switch
        SaveToast.jsx       # Save notification toast
        Icons.jsx           # SVG icon components
```


---

## What I'd Improve With More Time

- **TypeScript migration** — Add full type safety with interfaces for `Todo`, props, and state
- **Unit tests** — Add Vitest + React Testing Library for component and integration tests
- **Drag & drop reordering** — Allow users to reorder tasks via drag-and-drop
- **Due dates & priorities** — Extend the todo model with deadlines and priority levels
- **Categories / Tags** — Group tasks by project or label with color coding
- **Undo delete** — Show a brief "Undo" toast instead of permanently deleting immediately
- **Accessibility audit** — Full WCAG 2.1 AA compliance with screen reader testing
- **E2E tests** — Playwright or Cypress for full user-flow testing
- **PWA support** — Service worker + manifest for offline use and home screen install
- **Backend sync** — Optional REST API or Firebase backend for cross-device syncing

---