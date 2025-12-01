import { create } from 'zustand';
import { EditorState, EditorActions, ComponentType, Component } from './types';
import { undoRedoMiddleware } from './middleware';

const initialState: EditorState = {
  components: [],
  selectedComponentId: null,
  history: {
    past: [],
    future: [],
  },
};

const createComponent = (type: ComponentType): Component => {
  const id = `component-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  const baseComponent: Component = {
    id,
    type,
    x: 10,
    y: 10,
    width: 30,
    height: 10,
    props: {},
  };
  
  // 根据组件类型设置默认属性
  switch (type) {
    case 'text':
      baseComponent.props = {
        text: '这是一段文本',
        color: '#000000',
        fontSize: 16,
      };
      break;
    case 'image':
      baseComponent.props = {
        imageUrl: 'https://via.placeholder.com/300x100',
      };
      baseComponent.width = 40;
      baseComponent.height = 20;
      break;
    case 'button':
      baseComponent.props = {
        buttonText: '按钮',
        backgroundColor: '#007bff',
        color: '#ffffff',
        fontSize: 14,
      };
      baseComponent.width = 20;
      baseComponent.height = 8;
      break;
  }
  
  return baseComponent;
};

export const useEditorStore = create<EditorState & EditorActions>()(
  undoRedoMiddleware((set, get) => ({
    ...initialState,
    
    addComponent: (type: ComponentType) => {
      const newComponent = createComponent(type);
      set((state) => ({
        components: [...state.components, newComponent],
        selectedComponentId: newComponent.id,
      }));
    },
    
    deleteComponent: (id: string) => {
      set((state) => ({
        components: state.components.filter((comp) => comp.id !== id),
        selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
      }));
    },
    
    updateComponent: (id: string, updates: Partial<Component>) => {
      set((state) => ({
        components: state.components.map((comp) => 
          comp.id === id ? { ...comp, ...updates } : comp
        ),
      }));
    },
    
    selectComponent: (id: string | null) => {
      set((state) => ({
        selectedComponentId: id,
      }));
    },
    
    moveComponent: (id: string, x: number, y: number) => {
      set((state) => ({
        components: state.components.map((comp) => 
          comp.id === id ? { ...comp, x, y } : comp
        ),
      }));
    },
    
    resizeComponent: (id: string, width: number, height: number) => {
      set((state) => ({
        components: state.components.map((comp) => 
          comp.id === id ? { ...comp, width, height } : comp
        ),
      }));
    },
  }))
);