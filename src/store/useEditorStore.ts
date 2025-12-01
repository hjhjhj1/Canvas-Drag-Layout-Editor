import { create } from 'zustand';
import { undoMiddleware } from './undoMiddleware';
import { Component, ComponentType } from '../types/component';

interface EditorState {
  components: Component[];
  selectedComponentId: string | null;
  
  // 操作方法
  addComponent: (type: ComponentType, x: number, y: number) => void;
  removeComponent: (id: string) => void;
  updateComponent: (id: string, updates: Partial<Component>) => void;
  selectComponent: (id: string | null) => void;
  moveComponent: (id: string, x: number, y: number) => void;
  resizeComponent: (id: string, width: number, height: number) => void;
}

// 组件默认配置
const componentDefaults = {
  text: {
    defaultProps: {
      text: '文本内容',
      fontSize: 16,
      color: '#000000',
      textAlign: 'left' as const,
    },
    defaultSize: { width: 30, height: 10 },
  },
  image: {
    defaultProps: {
      imageUrl: 'https://via.placeholder.com/300x200',
    },
    defaultSize: { width: 40, height: 25 },
  },
  button: {
    defaultProps: {
      buttonText: '按钮',
      backgroundColor: '#1890ff',
      borderColor: '#1890ff',
      borderRadius: 4,
    },
    defaultSize: { width: 20, height: 8 },
  },
};

let nextId = 1;

export const useEditorStore = create<EditorState>()(
  undoMiddleware((set) => ({
    components: [],
    selectedComponentId: null,

    addComponent: (type: ComponentType, x: number, y: number) => {
      const config = componentDefaults[type];
      const newComponent: Component = {
        id: `component-${nextId++}`,
        type,
        x,
        y,
        width: config.defaultSize.width,
        height: config.defaultSize.height,
        props: config.defaultProps,
      };

      set((state) => ({
        components: [...state.components, newComponent],
        selectedComponentId: newComponent.id,
      }));
    },

    removeComponent: (id: string) => {
      set((state) => ({
        components: state.components.filter((c) => c.id !== id),
        selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
      }));
    },

    updateComponent: (id: string, updates: Partial<Component>) => {
      set((state) => ({
        components: state.components.map((c) =>
          c.id === id ? { ...c, ...updates } : c
        ),
      }));
    },

    selectComponent: (id: string | null) => {
      set({ selectedComponentId: id });
    },

    moveComponent: (id: string, x: number, y: number) => {
      set((state) => ({
        components: state.components.map((c) =>
          c.id === id ? { ...c, x, y } : c
        ),
      }));
    },

    resizeComponent: (id: string, width: number, height: number) => {
      set((state) => ({
        components: state.components.map((c) =>
          c.id === id ? { ...c, width, height } : c
        ),
      }));
    },
  }))
);