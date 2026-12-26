import { useTodoActions, useTodoState } from '../contexts/todoContext';
import TodoItem from './TodoItem';

const EMPTY_MESSAGES = {
  all: 'Nothing here yet. Add your first task above.',
  active: 'Nothing left to do.',
  completed: 'No completed tasks yet.',
};

const matchesFilter = {
  all: () => true,
  active: (todo) => !todo.completed,
  completed: (todo) => todo.completed,
};

export default function TodoList({ filter, listRef, onTaskLeaves }) {
  const { todos } = useTodoState();
  const { clearCompleted } = useTodoActions();

  // Derived on every render rather than stored, so it can never go stale.
  const visibleTodos = todos.filter(matchesFilter[filter]);
  const remaining = todos.filter((todo) => !todo.completed).length;
  const hasCompleted = remaining < todos.length;

  return (
    <>
      <section
        ref={listRef}
        tabIndex={-1}
        aria-label="Tasks"
        className="tray-surface rounded-xl bg-tray p-2 text-tray-ink"
      >
        {visibleTodos.length === 0 ? (
          <p className="px-2 py-6 text-center">{EMPTY_MESSAGES[filter]}</p>
        ) : (
          // Safari stops announcing a list without bullets unless the role is explicit.
          <ul role="list" className="flex flex-col gap-3">
            {visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                leavesWhenToggled={filter !== 'all'}
                onLeave={onTaskLeaves}
              />
            ))}
          </ul>
        )}
      </section>

      <div className="mt-2 flex min-h-11 flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-muted">
          {remaining} {remaining === 1 ? 'task' : 'tasks'} left
        </p>
        {hasCompleted && (
          <button
            type="button"
            className="min-h-11 rounded-lg px-3 underline underline-offset-4 transition-colors duration-150 hover:bg-field-border/20"
            onClick={() => {
              clearCompleted();
              onTaskLeaves();
            }}
          >
            Clear completed
          </button>
        )}
      </div>
    </>
  );
}
