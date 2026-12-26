import { FILTERS } from '../hooks/useFilter';

export default function TodoFilters({ filter, onChange }) {
  return (
    <div role="group" aria-label="Filter tasks" className="my-4 flex flex-wrap gap-2">
      {FILTERS.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={filter === name}
          className={`min-h-11 rounded-lg border px-4 capitalize transition-colors duration-150 ${
            filter === name
              ? 'border-accent bg-accent text-on-accent'
              : 'border-field-border hover:bg-field-border/20'
          }`}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
