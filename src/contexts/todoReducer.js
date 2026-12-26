export const initialState = {
  todos: [],
  // What the last delete or clear removed, with positions, so it can be undone.
  lastDeleted: null,
  saveFailed: false,
};

const remove = (state, shouldRemove) => {
  const lastDeleted = state.todos
    .map((todo, index) => ({ todo, index }))
    .filter(({ todo }) => shouldRemove(todo));
  if (lastDeleted.length === 0) return state;
  return { ...state, todos: state.todos.filter((todo) => !shouldRemove(todo)), lastDeleted };
};

const patch = (state, id, change) => ({
  ...state,
  todos: state.todos.map((todo) => (todo.id === id ? { ...todo, ...change(todo) } : todo)),
});

export function todoReducer(state, action) {
  switch (action.type) {
    case 'added': {
      const text = action.text.trim();
      if (!text) return state;
      return {
        ...state,
        todos: [{ id: action.id, todo: text, completed: false }, ...state.todos],
      };
    }

    case 'edited': {
      const text = action.text.trim();
      return text ? patch(state, action.id, () => ({ todo: text })) : state;
    }

    case 'toggled':
      return patch(state, action.id, (todo) => ({ completed: !todo.completed }));

    case 'deleted':
      return remove(state, (todo) => todo.id === action.id);

    case 'completedCleared':
      return remove(state, (todo) => todo.completed);

    case 'deleteUndone': {
      if (!state.lastDeleted) return state;
      const todos = [...state.todos];
      for (const { todo, index } of state.lastDeleted) {
        // Another tab may still have had it.
        if (!todos.some(({ id }) => id === todo.id)) todos.splice(index, 0, todo);
      }
      return { ...state, todos, lastDeleted: null };
    }

    case 'undoDismissed':
      return { ...state, lastDeleted: null };

    // Another tab saved a newer list.
    case 'replaced':
      return { ...state, todos: action.todos };

    case 'saveFinished':
      return state.saveFailed === !action.ok ? state : { ...state, saveFailed: !action.ok };

    default:
      throw new Error(`Unknown todo action: ${action.type}`);
  }
}
