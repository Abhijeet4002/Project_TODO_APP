import TodoItem from './TodoItem';
import { ClipboardIcon } from './Icons';

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="todo-list__empty">
        <span className="todo-list__empty-icon" aria-hidden="true"><ClipboardIcon size={48} /></span>
        <p>No todos here yet. Add one above!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
