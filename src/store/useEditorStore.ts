import { create } from 'zustand';
import { EditorState, ComponentProps, Action } from '../types';

// 实现undo/redo中间件
const undoMiddleware = (config: any) => (set: any, get: any, api: any) => {
  const initialState = config(set, get, api);

  return {
    ...initialState,
    dispatch: (action: Action) => {
      const state = get();

      // 处理撤销重做
      if (action.type === 'undo') {
        if (state.historyIndex > 0) {
          const targetIndex = state.historyIndex - 1;
          const pastState = state.history[targetIndex];
          set({
            ...pastState,
            historyIndex: targetIndex
          });
        }
        return;
      }

      if (action.type === 'redo') {
        if (state.historyIndex < state.history.length) {
          const targetIndex = state.historyIndex + 1;
          const nextState = state.history[targetIndex - 1];
          set({
            ...nextState,
            historyIndex: targetIndex
          });
        }
        return;
      }

      // 其他操作需要记录历史
      const currentHistory = state.history.slice(0, state.historyIndex);
      const newHistory = [...currentHistory, {
        components: [...state.components],
        selectedComponentId: state.selectedComponentId
      }];

      // 先执行原操作
      switch (action.type) {
        case 'addComponent': {
          set({
            components: [...state.components, action.payload],
            selectedComponentId: action.payload.id
          });
          break;
        }

        case 'updateComponent': {
          set({
            components: state.components.map(comp =>
              comp.id === action.payload.id ? { ...comp, ...action.payload } : comp
            )
          });
          break;
        }

        case 'deleteComponent': {
          set({
            components: state.components.filter(comp => comp.id !== action.payload.id),
            selectedComponentId: null
          });
          break;
        }

        case 'selectComponent': {
          set({ selectedComponentId: action.payload.id });
          break;
        }

        default:
          break;
      }

      // 更新历史记录
      set({
        history: newHistory,
        historyIndex: newHistory.length
      });
    }
  };
};

const initialState: EditorState = {
  components: [],
  selectedComponentId: null,
  history: [],
  historyIndex: 0
};

export const useEditorStore = create(undoMiddleware((set, get) => ({
  ...initialState,



  canUndo: () => {
    const state = get();
    return state.historyIndex > 0;
  },

  canRedo: () => {
    const state = get();
    return state.historyIndex < state.history.length;
  }
})));
