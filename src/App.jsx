import { useState, useEffect, useCallback } from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import ThemeToggle from './components/ThemeToggle';
import SaveToast from './components/SaveToast';
import { CheckCircleIcon } from './components/Icons';

const STORAGE_KEY = 'todo-app-todos';
const THEME_KEY = 'todo-app-theme';

function loadTodos() {
 try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [filter, setFilter] = useState('all');
  const [theme, setTheme] = useState(loadTheme);

  // Persist todos
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Persist & apply theme
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addTodo = useCallback((text) => {
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: text.trim(), completed: false },
    ]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const editTodo = useCallback((id, newText) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t)),
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const remaining = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="app-header">
          <h1>
            <span className="logo-icon" aria-hidden="true"><CheckCircleIcon size={28} /></span>
            My Todo List
          </h1>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>

        <AddTodo onAdd={addTodo} />

        <FilterBar filter={filter} onChange={setFilter} />

        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="app-footer">
          <span className="item-count">
            <strong>{remaining}</strong> item{remaining !== 1 ? 's' : ''} left
          </span>
          {completedCount > 0 && (
            <button className="clear-btn" onClick={clearCompleted}>
              Clear completed ({completedCount})
            </button>
          )}
        </footer>
      </div>

      <SaveToast todos={todos} />
    </div>
  );
}
