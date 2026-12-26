import { useId, useState } from 'react';
import IconButton from './IconButton';

export default function TodoEditor({ todo, onSave, onCancel }) {
  const [text, setText] = useState(todo.todo);
  const errorId = useId();
  const isBlank = !text.trim();

  const save = (event) => {
    event.preventDefault();
    if (!isBlank) onSave(text);
  };

  return (
    <form
      className="flex min-w-0 flex-1 flex-wrap items-center gap-2"
      onSubmit={save}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
      }}
    >
      <input
        type="text"
        // Opening the editor is the user's own action, so focus belongs here.
        autoFocus
        autoComplete="off"
        aria-label={`Edit task: ${todo.todo}`}
        aria-invalid={isBlank}
        aria-describedby={isBlank ? errorId : undefined}
        className="min-h-11 min-w-0 flex-1 rounded-lg border border-tray-ink/70 bg-control px-2"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <IconButton type="submit" label="Save changes" icon="💾" />
      <IconButton label="Cancel editing" icon="↩️" onClick={onCancel} />
      {isBlank && (
        <p id={errorId} role="alert" className="w-full text-sm text-tray-danger">
          A task needs some text. To remove it, cancel and use Delete.
        </p>
      )}
    </form>
  );
}
