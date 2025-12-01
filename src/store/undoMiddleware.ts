import { StateCreator, StoreMutatorIdentifier } from 'zustand';

type UndoState = {
  past: any[];
  future: any[];
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;
};

type UndoMiddleware = <
  T,
  Mps extends [StoreMutatorIdentifier, unknown][] = [],
  Mcs extends [StoreMutatorIdentifier, unknown][] = [],
>(
  f: StateCreator<T, Mps, Mcs>,
  name?: string,
) => StateCreator<T & UndoState, Mps, Mcs>;

type Undo = [['undo', never], UndoMiddleware];

export const undoMiddleware: UndoMiddleware = (f, name) => (
  set,
  get,
  store,
) => {
  const initialState = f(
    (partial, replace) => {
      const currentState = get();
      const { past, future, ...rest } = currentState;

      set({
        past: [...past, rest],
        future: [],
      });

      if (replace) {
        replace(partial as any);
      } else {
        set(partial as any);
      }
    },
    get,
    store,
  );

  return {
    ...initialState,
    past: [],
    future: [],
    undo: () => {
      const currentState = get();
      const { past, future, ...rest } = currentState;

      if (past.length === 0) return;

      const previousState = past[past.length - 1];
      const newPast = past.slice(0, past.length - 1);

      set({
        ...previousState,
        past: newPast,
        future: [...future, rest],
      });
    },
    redo: () => {
      const currentState = get();
      const { past, future, ...rest } = currentState;

      if (future.length === 0) return;

      const nextState = future[future.length - 1];
      const newFuture = future.slice(0, future.length - 1);

      set({
        ...nextState,
        past: [...past, rest],
        future: newFuture,
      });
    },
    clearHistory: () => {
      set({
        past: [],
        future: [],
      });
    },
  };
};

declare module 'zustand' {
  interface StoreMutators<S, A> {
    undo: S extends UndoState ? S : S & UndoState;
  }
}