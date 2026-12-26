import { useTodoActions, useTodoState } from '../contexts/todoContext';

const describe = (deleted) =>
  deleted.length === 1 ? `Deleted “${deleted[0].todo.todo}”` : `Deleted ${deleted.length} tasks`;

/** Stays until used or dismissed: a timer would be unfair to slow readers. */
export default function UndoBar({ onClosed }) {
  const { lastDeleted } = useTodoState();
  const { undoDelete, dismissUndo } = useTodoActions();

  const button =
    'min-h-11 shrink-0 rounded-lg px-3 transition-colors duration-150 hover:bg-field-border/20';

  return (
    <div
      className={
        lastDeleted
          ? 'sticky bottom-3 mt-2 flex items-center gap-1 rounded-lg border border-field-border bg-panel py-1 pl-4 pr-1 shadow-lg'
          : ''
      }
    >
      {/* Always mounted: screen readers only announce changes inside an existing live region. */}
      <p role="status" className="min-w-0 flex-1 truncate">
        {lastDeleted && describe(lastDeleted)}
      </p>
      {lastDeleted && (
        <>
          <button
            type="button"
            className={`${button} font-bold underline underline-offset-4`}
            onClick={() => {
              undoDelete();
              onClosed();
            }}
          >
            Undo
          </button>
          <button
            type="button"
            className={button}
            onClick={() => {
              dismissUndo();
              onClosed();
            }}
          >
            Dismiss
          </button>
        </>
      )}
    </div>
  );
}
