import React from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent, useDroppable } from '@dnd-kit/core';
import { Component } from '../types/component';
import { useEditorStore } from '../store/useEditorStore';
import CanvasComponent from './CanvasComponent';

const Canvas: React.FC = () => {
  const { components, addComponent, selectComponent } = useEditorStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && over.id === 'canvas') {
      // 使用固定位置来简化测试，后续可以优化为实际鼠标位置
      // 暂时使用画布中心位置
      const centerX = 50;
      const centerY = 50;

      addComponent(active.id as any, centerX, centerY);
    }
  };

  const { setNodeRef } = useDroppable({ id: 'canvas' });

  return (
    <div className="flex-1 flex flex-col bg-gray-100">
      <div className="p-4 bg-white border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">画布</h2>
        <div className="flex gap-2">
          <button
            onClick={() => useEditorStore.getState().undo()}
            className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            撤销
          </button>
          <button
            onClick={() => useEditorStore.getState().redo()}
            className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            重做
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <div
            ref={setNodeRef}
            id="canvas"
            className="relative w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg border-2 border-dashed border-gray-300 min-h-[500px]"
          >
            {components.map((component) => (
              <CanvasComponent key={component.id} component={component} />
            ))}
          </div>
        </DndContext>
      </div>
    </div>
  );
};

export default Canvas;