import { useRef, useState } from 'react';
import { useTodoActions } from '../contexts/todoContext';

export default function TodoForm({ onAdded }) {
  const { addTodo } = useTodoActions();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const add = (event) => {
    event.preventDefault();
    inputRef.current.focus();
    if (!text.trim()) {
      setError('Write a task before adding it.');
      return;
    }
    addTodo(text);
    setText('');
    onAdded();
  };

  return (
    <form onSubmit={add} noValidate>
      <label htmlFor="new-todo" className="mb-1 block text-sm text-muted">
        New task
      </label>
      <div className="flex">
        <input
          ref={inputRef}
          id="new-todo"
          type="text"
          autoComplete="off"
          placeholder="Write Todo..."
          className="min-h-11 w-full min-w-0 rounded-l-lg border border-field-border bg-field px-3 py-1.5 placeholder:text-muted"
          value={text}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'new-todo-error' : undefined}
          onChange={(event) => {
            setText(event.target.value);
            setError('');
          }}
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-r-lg bg-accent px-5 py-1 text-on-accent transition-colors duration-150 hover:bg-accent-hover"
        >
          Add
        </button>
      </div>
      {error && (
        <p id="new-todo-error" role="alert" className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
