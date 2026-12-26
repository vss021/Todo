import { useRef } from 'react';
import TodoFilters from './components/TodoFilters';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import ThemeToggle from './components/ThemeToggle';
import UndoBar from './components/UndoBar';
import { useTodoState } from './contexts/todoContext';
import { useFilter } from './hooks/useFilter';

export default function App() {
  const { saveFailed } = useTodoState();
  const [filter, setFilter] = useFilter();
  const listRef = useRef(null);

  // Removing a task also removes the focused button. Without this, keyboard and
  // screen reader users would be sent back to the top of the page.
  const focusList = () => listRef.current?.focus();

  // A new task would be invisible under "Completed".
  const showNewTask = () => {
    if (filter === 'completed') setFilter('all');
  };

  return (
    <div className="min-h-dvh bg-page px-3 py-8 text-ink">
      <main className="mx-auto w-full max-w-2xl rounded-2xl bg-panel px-4 py-3 shadow-md">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
        <h1 className="mb-8 text-center text-4xl font-bold sm:text-5xl">My Todo</h1>

        {saveFailed && (
          <p role="alert" className="mb-4 rounded-lg border border-danger px-3 py-2 text-danger">
            Your browser could not save the latest changes. They will be lost when you close this
            page.
          </p>
        )}

        <TodoForm onAdded={showNewTask} />
        <TodoFilters filter={filter} onChange={setFilter} />
        <TodoList filter={filter} listRef={listRef} onTaskLeaves={focusList} />
        <UndoBar onClosed={focusList} />
      </main>
    </div>
  );
}
