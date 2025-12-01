import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentType } from '../types';

const ComponentItem: React.FC<{ type: ComponentType; label: string; icon: string }> = ({ type, label, icon }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: type
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-blue-500 cursor-move transition-colors mb-3 flex flex-col items-center"
    >
      <span className="text-2xl mb-2">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

const ComponentPanel: React.FC = () => {
  const components = [
    { type: 'text' as ComponentType, label: '文字', icon: '📝' },
    { type: 'image' as ComponentType, label: '图片', icon: '🖼️' },
    { type: 'button' as ComponentType, label: '按钮', icon: '🔘' }
  ];

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
      <h2 className="text-lg font-bold mb-4">组件面板</h2>
      <div className="space-y-2">
        {components.map((comp) => (
          <ComponentItem key={comp.type} {...comp} />
        ))}
      </div>
    </div>
  );
};

export default ComponentPanel;
