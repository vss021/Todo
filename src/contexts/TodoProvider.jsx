import { useEffect, useMemo, useReducer, useRef } from 'react';
import { createId, loadTodos, parseTodos, saveTodos, TODOS_KEY } from '../lib/todoStorage';
import { TodoActionsContext, TodoStateContext } from './todoContext';
import { initialState, todoReducer } from './todoReducer';

export function TodoProvider({ children }) {
  // Load while creating the state. Loading in an effect would let the save effect
  // below overwrite the stored list with the empty first render.
  const [state, dispatch] = useReducer(todoReducer, initialState, (initial) => ({
    ...initial,
    todos: loadTodos(),
  }));
  const { todos } = state;
  const storedTodos = useRef(todos);

  useEffect(() => {
    if (todos === storedTodos.current) return;
    storedTodos.current = todos;
    dispatch({ type: 'saveFinished', ok: saveTodos(todos) });
  }, [todos]);

  // Keep open tabs in step, so one does not save over the other's changes.
  useEffect(() => {
    const onStorage = (event) => {
      // The key is null when the whole storage was cleared.
      if (event.key !== TODOS_KEY && event.key !== null) return;
      const incoming = parseTodos(event.newValue);
      if (incoming.damaged) return;
      storedTodos.current = incoming.todos;
      dispatch({ type: 'replaced', todos: incoming.todos });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const actions = useMemo(
    () => ({
      addTodo: (text) => dispatch({ type: 'added', id: createId(), text }),
      updateTodo: (id, text) => dispatch({ type: 'edited', id, text }),
      toggleComplete: (id) => dispatch({ type: 'toggled', id }),
      deleteTodo: (id) => dispatch({ type: 'deleted', id }),
      clearCompleted: () => dispatch({ type: 'completedCleared' }),
      undoDelete: () => dispatch({ type: 'deleteUndone' }),
      dismissUndo: () => dispatch({ type: 'undoDismissed' }),
    }),
    [],
  );

  return (
    <TodoActionsContext.Provider value={actions}>
      <TodoStateContext.Provider value={state}>{children}</TodoStateContext.Provider>
    </TodoActionsContext.Provider>
  );
}
