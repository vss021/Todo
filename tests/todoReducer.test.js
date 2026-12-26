import { describe, expect, it } from 'vitest';
import { initialState, todoReducer } from '../src/contexts/todoReducer';

const a = { id: 'a', todo: 'Apples', completed: false };
const b = { id: 'b', todo: 'Bread', completed: true };
const c = { id: 'c', todo: 'Cheese', completed: true };
const start = { ...initialState, todos: [a, b, c] };
const run = (state, ...actions) => actions.reduce(todoReducer, state);

describe('todoReducer', () => {
  it('adds trimmed tasks to the top', () => {
    const { todos } = run(start, { type: 'added', id: 'd', text: '  Dates ' });
    expect(todos[0]).toEqual({ id: 'd', todo: 'Dates', completed: false });
    expect(todos).toHaveLength(4);
  });

  it('ignores blank text when adding and editing', () => {
    expect(run(start, { type: 'added', id: 'd', text: '   ' })).toBe(start);
    expect(run(start, { type: 'edited', id: 'a', text: '   ' })).toBe(start);
  });

  it('edits and toggles only the matching task', () => {
    const { todos } = run(
      start,
      { type: 'edited', id: 'a', text: 'Avocado ' },
      { type: 'toggled', id: 'b' },
    );
    expect(todos).toEqual([{ ...a, todo: 'Avocado' }, { ...b, completed: false }, c]);
  });

  it('puts a deleted task back in its place', () => {
    const deleted = run(start, { type: 'deleted', id: 'b' });
    expect(deleted.todos).toEqual([a, c]);
    expect(run(deleted, { type: 'deleteUndone' })).toEqual(start);
  });

  it('clears completed tasks and restores all of them', () => {
    const cleared = run(start, { type: 'completedCleared' });
    expect(cleared.todos).toEqual([a]);
    expect(run(cleared, { type: 'deleteUndone' }).todos).toEqual([a, b, c]);
  });

  it('keeps the earlier undo when a delete matches nothing', () => {
    const deleted = run(start, { type: 'deleted', id: 'b' });
    expect(run(deleted, { type: 'deleted', id: 'missing' })).toBe(deleted);
  });

  it('does not duplicate a task that came back from another tab', () => {
    const state = run(
      start,
      { type: 'deleted', id: 'b' },
      { type: 'replaced', todos: [a, b, c] },
      { type: 'deleteUndone' },
    );
    expect(state.todos).toEqual([a, b, c]);
  });

  it('forgets the deleted task once undo is dismissed', () => {
    const state = run(start, { type: 'deleted', id: 'b' }, { type: 'undoDismissed' });
    expect(run(state, { type: 'deleteUndone' }).todos).toEqual([a, c]);
  });

  it('rejects unknown actions', () => {
    expect(() => run(start, { type: 'typo' })).toThrow('typo');
  });
});
