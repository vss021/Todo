import { createContext, useContext } from 'react';

// Two contexts: the actions never change, so a component that only dispatches
// (such as the add form) does not re-render every time the list does.
export const TodoStateContext = createContext(null);
export const TodoActionsContext = createContext(null);

function useRequired(context) {
  const value = useContext(context);
  if (!value) throw new Error('Todo hooks must be used inside <TodoProvider>');
  return value;
}

export const useTodoState = () => useRequired(TodoStateContext);
export const useTodoActions = () => useRequired(TodoActionsContext);
