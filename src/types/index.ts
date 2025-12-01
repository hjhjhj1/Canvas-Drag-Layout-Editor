export type ComponentType = 'text' | 'image' | 'button';

export interface ComponentProps {
  // 基础属性
  id: string;
  type: ComponentType;
  x: number; // 百分比坐标
  y: number;
  width: number;
  height: number;
  zIndex: number;
  
  // 文本属性
  text?: string;
  fontSize?: number;
  color?: string;
  textAlign?: 'left' | 'center' | 'right';
  
  // 图片属性
  imageUrl?: string;
  
  // 按钮属性
  buttonText?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
}

export interface EditorState {
  components: ComponentProps[];
  selectedComponentId: string | null;
  history: { type: string; payload: any }[];
  historyIndex: number;
}

export type Action = 
  | { type: 'addComponent'; payload: ComponentProps }
  | { type: 'updateComponent'; payload: Partial<ComponentProps> & { id: string } }
  | { type: 'deleteComponent'; payload: { id: string } }
  | { type: 'selectComponent'; payload: { id: string | null } }
  | { type: 'undo' }
  | { type: 'redo' };
