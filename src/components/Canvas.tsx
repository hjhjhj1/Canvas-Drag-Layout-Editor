import React, { useRef } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useEditorStore } from '../store/useEditorStore';
import CanvasComponent from './CanvasComponent';

const Canvas: React.FC = () => {
  const { components } = useEditorStore();
  const canvasRef = useRef<HTMLDivElement>(null);

  const { isOver, setNodeRef } = useDroppable({
    id: 'canvas'
  });

  return (
    <div className="flex-1 relative bg-gray-100">
      <div className="h-full flex items-center justify-center p-8">
          <div
            ref={(node) => {
              canvasRef.current = node;
              setNodeRef(node);
            }}
            className={`w-full max-w-4xl aspect-video bg-white rounded-lg shadow-lg relative overflow-hidden border-4 ${
              isOver ? 'border-blue-500' : 'border-gray-300'
            }`}
          >
            {/* 网格背景 */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            {/* 渲染组件 */}
            {components.map((component) => (
              <CanvasComponent key={component.id} component={component} />
            ))}
          </div>
      </div>
    </div>
  );
};

export default Canvas;
