import React from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors, DragEndEvent, useDroppable } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useEditorStore } from '../store';
import CanvasComponent from './CanvasComponent';

const Canvas: React.FC = () => {
  const { components, addComponent, moveComponent, selectedComponentId, selectComponent } = useEditorStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    console.log('handleDragEnd called', { active, over });

    if (!over) {
      console.log('No over element');
      return;
    }

    const activeData = active.data.current;
    const overData = over.data.current;

    console.log('Active data:', activeData);
    console.log('Over data:', overData);

    // 检查是否是从组件面板拖拽到画布
    if (activeData?.type === 'component' && overData?.type === 'canvas') {
      const componentType = activeData.componentType;
      console.log('Adding component:', componentType);
      addComponent(componentType);
    } else if (activeData?.type === 'canvas-component' && overData?.type === 'canvas') {
      // 画布内拖拽，暂时不处理
      console.log('Canvas component drag');
    }
  };

  const handleCanvasClick = () => {
    selectComponent(null);
  };

  // 注册画布为可放置区域
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
    data: { type: 'canvas' }
  });

  console.log('Canvas droppable:', { isOver });

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="flex-1 h-full bg-white relative">
        <div
          ref={setNodeRef}
          id="canvas"
          className="w-full h-full relative bg-gray-50"
          onClick={handleCanvasClick}
        >
          {/* 画布网格背景 */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YwZjBmMCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]"
          />

          {/* 渲染画布上的组件 */}
          {components.map((component) => (
            <CanvasComponent
              key={component.id}
              component={component}
              isSelected={selectedComponentId === component.id}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
};

export default Canvas;