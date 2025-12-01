import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentConfig, ComponentType } from '../types/component';

const components: ComponentConfig[] = [
  {
    type: 'text',
    label: '文本',
    icon: '📝',
    defaultProps: {
      text: '文本内容',
      fontSize: 16,
      color: '#000000',
      textAlign: 'left',
    },
    defaultSize: { width: 30, height: 10 },
  },
  {
    type: 'image',
    label: '图片',
    icon: '🖼️',
    defaultProps: {
      imageUrl: 'https://via.placeholder.com/300x200',
    },
    defaultSize: { width: 40, height: 25 },
  },
  {
    type: 'button',
    label: '按钮',
    icon: '🔘',
    defaultProps: {
      buttonText: '按钮',
      backgroundColor: '#1890ff',
      borderColor: '#1890ff',
      borderRadius: 4,
    },
    defaultSize: { width: 20, height: 8 },
  },
];

interface DraggableComponentItemProps {
  config: ComponentConfig;
}

const DraggableComponentItem: React.FC<DraggableComponentItemProps> = ({ config }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ 
    id: config.type 
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`p-4 mb-3 bg-white border-2 rounded-lg cursor-move transition-all ${
        isDragging ? 'opacity-50' : 'hover:border-blue-500 hover:shadow-md'
      }`}
    >
      <div className="flex items-center justify-center">
        <span className="text-2xl mr-2">{config.icon}</span>
        <span className="text-sm font-medium text-gray-700">{config.label}</span>
      </div>
    </div>
  );
};

const ComponentPanel: React.FC = () => {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold text-gray-800 mb-4">组件面板</h2>
      <div className="space-y-2">
        {components.map((config) => (
          <DraggableComponentItem key={config.type} config={config} />
        ))}
      </div>
    </div>
  );
};

export default ComponentPanel;