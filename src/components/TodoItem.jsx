import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTodoActions } from '../contexts/todoContext';
import IconButton from './IconButton';
import TodoEditor from './TodoEditor';

export default function TodoItem({ todo, leavesWhenToggled, onLeave }) {
  const { updateTodo, deleteTodo, toggleComplete } = useTodoActions();
  const [isEditing, setIsEditing] = useState(false);
  const editButtonRef = useRef(null);

  const closeEditor = () => {
    // The Edit button has to be back on the page before it can take focus.
    flushSync(() => setIsEditing(false));
    editButtonRef.current?.focus();
  };

  return (
    <li
      className={`flex items-center gap-x-2 rounded-lg px-3 py-1.5 shadow-sm transition-colors duration-300 ${
        todo.completed ? 'bg-item-done' : 'bg-item'
      }`}
    >
      {isEditing ? (
        <TodoEditor
          todo={todo}
          onSave={(text) => {
            updateTodo(todo.id, text);
            closeEditor();
          }}
          onCancel={closeEditor}
        />
      ) : (
        <>
          <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-x-3">
            <input
              type="checkbox"
              className="h-5 w-5 shrink-0 cursor-pointer accent-accent"
              checked={todo.completed}
              onChange={() => {
                toggleComplete(todo.id);
                if (leavesWhenToggled) onLeave();
              }}
            />
            <span
              className={`min-w-0 [overflow-wrap:anywhere] ${todo.completed ? 'line-through' : ''}`}
            >
              {todo.todo}
            </span>
          </label>
          <IconButton
            ref={editButtonRef}
            label={`Edit ${todo.todo}`}
            icon="✏️"
            onClick={() => setIsEditing(true)}
          />
          <IconButton
            label={`Delete ${todo.todo}`}
            icon="❌"
            onClick={() => {
              deleteTodo(todo.id);
              onLeave();
            }}
          />
        </>
      )}
    </li>
  );
}
