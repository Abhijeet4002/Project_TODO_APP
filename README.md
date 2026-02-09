# Todo App

A React-based todo list application with full CRUD functionality, localStorage persistence, dark mode, and a polished UI.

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

