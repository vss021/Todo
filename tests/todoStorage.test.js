import { describe, expect, it, vi } from 'vitest';
import { BACKUP_KEY, createId, loadTodos, saveTodos, TODOS_KEY } from '../src/lib/todoStorage';

const store = (value) => localStorage.setItem(TODOS_KEY, value);

describe('todo storage', () => {
  it('starts empty when nothing is saved', () => {
    expect(loadTodos()).toEqual([]);
    expect(localStorage.getItem(BACKUP_KEY)).toBeNull();
  });

  it('loads a list saved by the first version of the app unchanged', () => {
    const old = [
      { id: 1700000000001, todo: 'Newer', completed: false },
      { id: 1700000000000, todo: 'Older', completed: true },
    ];
    localStorage.setItem('todos', JSON.stringify(old));
    expect(loadTodos()).toEqual(old);
    expect(localStorage.getItem(BACKUP_KEY)).toBeNull();
  });

  it('round-trips a saved list', () => {
    const todos = [{ id: 'a', todo: 'Apples', completed: true }];
    expect(saveTodos(todos)).toBe(true);
    expect(loadTodos()).toEqual(todos);
  });

  it.each(['{not json', '', '{"a":1}', '"text"', '42'])(
    'survives the damaged value %j and keeps a backup',
    (raw) => {
      store(raw);
      expect(loadTodos()).toEqual([]);
      expect(localStorage.getItem(BACKUP_KEY)).toBe(raw);
    },
  );

  it('keeps the good entries of a partly damaged list', () => {
    store(JSON.stringify([null, 5, { id: 1 }, { id: 2, todo: '  ' }, { id: 3, todo: 'Good' }]));
    expect(loadTodos()).toEqual([{ id: 3, todo: 'Good', completed: false }]);
    expect(localStorage.getItem(BACKUP_KEY)).not.toBeNull();
  });

  it('gives colliding and missing ids new ones', () => {
    store(JSON.stringify([{ id: 1, todo: 'A' }, { id: 1, todo: 'B' }, { todo: 'C' }]));
    const todos = loadTodos();
    expect(todos.map(({ todo }) => todo)).toEqual(['A', 'B', 'C']);
    expect(new Set(todos.map(({ id }) => id)).size).toBe(3);
  });

  it('copes with blocked storage', () => {
    const blocked = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    expect(loadTodos()).toEqual([]);
    expect(saveTodos([])).toBe(false);
  });

  it('creates unique ids even where randomUUID is missing', () => {
    vi.stubGlobal('crypto', {});
    const ids = Array.from({ length: 500 }, createId);
    vi.unstubAllGlobals();
    expect(new Set(ids).size).toBe(500);
  });
});
