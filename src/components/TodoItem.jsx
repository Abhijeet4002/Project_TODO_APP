import { useState, useRef, useEffect } from 'react';
import { CheckIcon, PencilIcon, TrashIcon } from './Icons';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [removing, setRemoving] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const startEdit = () => {
    setDraft(todo.text);
    setEditing(true);
  };

  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    }
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 250);
  };

  return (
    <li
      className={`todo-item${todo.completed ? ' todo-item--done' : ''}${removing ? ' todo-item--removing' : ''}`}
      onDoubleClick={() => !editing && !todo.completed && startEdit()}
    >
      <label className="todo-item__toggle" title="Toggle complete">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-item__check" aria-hidden="true">
          {todo.completed ? <CheckIcon size={14} /> : null}
        </span>
      </label>

      {editing ? (
        <input
          ref={inputRef}
          className="todo-item__edit"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span className="todo-item__text">{todo.text}</span>
      )}

      <div className="todo-item__actions">
        {!editing && !todo.completed && (
          <button
            className="todo-item__edit-btn"
            onClick={startEdit}
            title="Edit"
            aria-label="Edit todo"
          >
            <PencilIcon size={15} />
          </button>
        )}
        <button
          className="todo-item__delete"
          onClick={handleDelete}
          title="Delete"
          aria-label="Delete todo"
        >
          <TrashIcon size={15} />
        </button>
      </div>
    </li>
  );
}
