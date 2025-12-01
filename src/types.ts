export type ComponentType = 'text' | 'image' | 'button';

export interface Component {
  id: string;
  type: ComponentType;
  x: number; // 相对百分比位置
  y: number; // 相对百分比位置
  width: number; // 相对百分比宽度
  height: number; // 相对百分比高度
  props: {
    text?: string;
    imageUrl?: string;
    buttonText?: string;
    backgroundColor?: string;
    color?: string;
    fontSize?: number;
  };
}

export interface EditorState {
  components: Component[];
  selectedComponentId: string | null;
  history: {
    past: Component[][];
    future: Component[][];
  };
}

export interface EditorActions {
  addComponent: (type: ComponentType) => void;
  deleteComponent: (id: string) => void;
  updateComponent: (id: string, updates: Partial<Component>) => void;
  selectComponent: (id: string | null) => void;
  moveComponent: (id: string, x: number, y: number) => void;
  resizeComponent: (id: string, width: number, height: number) => void;
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;
}