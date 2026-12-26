// Same key and record shape ({ id, todo, completed }) as the first version of the app,
// so lists saved by it still open.
export const TODOS_KEY = 'todos';
export const BACKUP_KEY = 'todos:backup';

export function createId() {
  // randomUUID only exists on https and localhost.
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

/** Turns a stored string into usable todos. `damaged` means something had to be left out. */
export function parseTodos(raw) {
  if (raw === null) return { todos: [], damaged: false };

  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    return { todos: [], damaged: true };
  }
  if (!Array.isArray(saved)) return { todos: [], damaged: saved !== null };

  const usedIds = new Set();
  const todos = [];
  for (const entry of saved) {
    if (typeof entry?.todo !== 'string' || !entry.todo.trim()) continue;

    // Ids used to come from Date.now(), so two saved todos can share one.
    const hasUsableId = ['string', 'number'].includes(typeof entry.id) && !usedIds.has(entry.id);
    const id = hasUsableId ? entry.id : createId();
    usedIds.add(id);
    todos.push({ id, todo: entry.todo, completed: entry.completed === true });
  }
  return { todos, damaged: todos.length !== saved.length };
}

export function loadTodos() {
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    const { todos, damaged } = parseTodos(raw);
    // The next save replaces the stored value, so keep a copy of what we could not read.
    if (damaged) localStorage.setItem(BACKUP_KEY, raw);
    return todos;
  } catch {
    return []; // Storage is blocked.
  }
}

/** Returns false when the browser refuses the write (storage full or blocked). */
export function saveTodos(todos) {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    return true;
  } catch {
    return false;
  }
}
