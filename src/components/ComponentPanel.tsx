import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentType } from '../types';

interface ComponentItemProps {
  type: ComponentType;
  icon: React.ReactNode;
  label: string;
}

const ComponentItem: React.FC<ComponentItemProps> = ({ type, icon, label }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `component-${type}`,
    data: { type: 'component', componentType: type }
  });

  console.log('ComponentPanel item:', { type, isDragging, attributes, listeners });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`p-4 mb-3 bg-white border-2 rounded-lg cursor-move transition-all duration-200 ${
        isDragging ? 'opacity-50' : 'hover:border-blue-500 hover:shadow-lg'
      }`}
    >
      <div className="flex items-center">
        <div className="text-2xl mr-3">{icon}</div>
        <div className="font-medium">{label}</div>
      </div>
    </div>
  );
};

const ComponentPanel: React.FC = () => {
  const components: ComponentItemProps[] = [
    { type: 'text', icon: '📝', label: '文字' },
    { type: 'image', icon: '🖼️', label: '图片' },
    { type: 'button', icon: '🔘', label: '按钮' },
  ];

  return (
    <div className="w-64 h-full bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800">组件面板</h2>
      <div className="space-y-2">
        {components.map((component) => (
          <ComponentItem
            key={component.type}
            type={component.type}
            icon={component.icon}
            label={component.label}
          />
        ))}
      </div>
    </div>
  );
};

export default ComponentPanel;