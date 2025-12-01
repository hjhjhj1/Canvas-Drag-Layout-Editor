import React from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import ComponentPanel from './components/ComponentPanel';
import Canvas from './components/Canvas';
import PropertyPanel from './components/PropertyPanel';
import { useEditorStore } from './store/useEditorStore';
import { ComponentProps, ComponentType } from './types';

function App() {
  const { components, dispatch } = useEditorStore();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const componentType = active.id as ComponentType;

    if (over && over.id === 'canvas' && event.pointerCoordinates) {
      const canvas = document.querySelector('[data-droppable-id="canvas"]') as HTMLDivElement;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const x = ((event.pointerCoordinates.x || 0) - rect.left) / rect.width * 100;
        const y = ((event.pointerCoordinates.y || 0) - rect.top) / rect.height * 100;

        const newComponent: ComponentProps = {
          id: `${Date.now()}-${Math.random()}`,
          type: componentType,
          x: Math.max(0, Math.min(100 - 20, x - 10)),
          y: Math.max(0, Math.min(100 - 10, y - 5)),
          width: 20,
          height: 10,
          zIndex: components.length + 1,
          text: componentType === 'text' ? '新文本' : undefined,
          buttonText: componentType === 'button' ? '按钮' : undefined,
          imageUrl: componentType === 'image' ? 'https://via.placeholder.com/200x100' : undefined,
          fontSize: 16,
          color: '#000000',
          textAlign: 'left',
          buttonBgColor: '#3b82f6',
          buttonTextColor: '#ffffff'
        };

        dispatch({ type: 'addComponent', payload: newComponent });
      }
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="h-screen flex">
        <ComponentPanel />
        <Canvas />
        <PropertyPanel />
      </div>
    </DndContext>
  );
}

export default App;
