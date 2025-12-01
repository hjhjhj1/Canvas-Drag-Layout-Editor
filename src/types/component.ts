export type ComponentType = 'text' | 'image' | 'button';

export interface Component {
  id: string;
  type: ComponentType;
  x: number; // 相对百分比 0-100
  y: number; // 相对百分比 0-100
  width: number; // 相对百分比 0-100
  height: number; // 相对百分比 0-100
  props: {
    // 文本组件属性
    text?: string;
    fontSize?: number;
    color?: string;
    textAlign?: 'left' | 'center' | 'right';
    
    // 图片组件属性
    imageUrl?: string;
    
    // 按钮组件属性
    buttonText?: string;
    backgroundColor?: string;
    borderColor?: string;
    borderRadius?: number;
  };
}

export interface ComponentConfig {
  type: ComponentType;
  label: string;
  icon: string;
  defaultProps: Component['props'];
  defaultSize: { width: number; height: number };
}