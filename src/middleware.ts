import { StateCreator } from 'zustand';
import { EditorState } from './types';

export const undoRedoMiddleware = <T extends EditorState>(
  config: StateCreator<T, [], []>
): StateCreator<T, [], []> => {
  return (set, get, api) => {
    const wrappedSet = (partial: any, replace?: boolean) => {
      const state = get();
      
      // 保存当前状态到历史记录
      set((prevState: T) => ({
        history: {
          ...prevState.history,
          past: [...prevState.history.past, prevState.components],
          future: [],
        },
      }), false);
      
      // 应用新状态
      set(partial, replace);
    };
    
    const store = config(wrappedSet, get, api);
    
    // 添加undo和redo方法
    return {
      ...store,
      undo: () => {
        const state = get();
        if (state.history.past.length === 0) return;
        
        const previousComponents = state.history.past[state.history.past.length - 1];
        const newPast = state.history.past.slice(0, -1);
        
        set((prevState: T) => ({
          components: previousComponents,
          history: {
            ...prevState.history,
            past: newPast,
            future: [...prevState.history.future, prevState.components],
          },
        }));
      },
      redo: () => {
        const state = get();
        if (state.history.future.length === 0) return;
        
        const nextComponents = state.history.future[state.history.future.length - 1];
        const newFuture = state.history.future.slice(0, -1);
        
        set((prevState: T) => ({
          components: nextComponents,
          history: {
            ...prevState.history,
            past: [...prevState.history.past, prevState.components],
            future: newFuture,
          },
        }));
      },
      clearHistory: () => {
        set((prevState: T) => ({
          history: {
            past: [],
            future: [],
          },
        }));
      },
    };
  };
};