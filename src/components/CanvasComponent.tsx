import React, { useRef, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { useEditorStore } from '../store/useEditorStore';
import { ComponentProps } from '../types';

interface CanvasComponentProps {
  component: ComponentProps;
}

const CanvasComponent: React.FC<CanvasComponentProps> = ({ component }) => {
  const { selectedComponentId, dispatch } = useEditorStore();
  const isSelected = selectedComponentId === component.id;
  const lastPosition = useRef({ x: component.x, y: component.y });

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: component.id,
    data: { component }
  });

  useEffect(() => {
    lastPosition.current = { x: component.x, y: component.y };
  }, [component.x, component.y]);

  useEffect(() => {
    if (!isDragging && transform) {
      const dx = (transform.x / window.innerWidth) * 100;
      const dy = (transform.y / window.innerHeight) * 100;

      const newX = Math.max(0, Math.min(100 - component.width, lastPosition.current.x + dx));
      const newY = Math.max(0, Math.min(100 - component.height, lastPosition.current.y + dy));

      if (newX !== lastPosition.current.x || newY !== lastPosition.current.y) {
        dispatch({
          type: 'updateComponent',
          payload: {
            id: component.id,
            x: newX,
            y: newY
          }
        });
      }
    }
  }, [isDragging, transform]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isDragging && e.target === e.currentTarget) {
      dispatch({ type: 'selectComponent', payload: { id: component.id } });
    }
  };

  const handleResize = (direction: 'top' | 'right' | 'bottom' | 'left' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right') => {
    return (e: React.MouseEvent) => {
      e.stopPropagation();
      const startX = e.clientX;
      const startY = e.clientY;
      const startWidth = component.width;
      const startHeight = component.height;
      const startXPos = component.x;
      const startYPos = component.y;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const dx = ((moveEvent.clientX - startX) / window.innerWidth) * 100;
        const dy = ((moveEvent.clientY - startY) / window.innerHeight) * 100;

        let newWidth = startWidth;
        let newHeight = startHeight;
        let newX = startXPos;
        let newY = startYPos;

        if (direction.includes('right')) newWidth = Math.max(5, Math.min(100 - newX, startWidth + dx));
        if (direction.includes('left')) {
          newWidth = Math.max(5, startWidth - dx);
          newX = Math.max(0, startXPos + dx);
        }
        if (direction.includes('bottom')) newHeight = Math.max(5, Math.min(100 - newY, startHeight + dy));
        if (direction.includes('top')) {
          newHeight = Math.max(5, startHeight - dy);
          newY = Math.max(0, startYPos + dy);
        }

        dispatch({ type: 'updateComponent', payload: { id: component.id, width: newWidth, height: newHeight, x: newX, y: newY } });
      };

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    };
  };

  const renderContent = () => {
    switch (component.type) {
      case 'text':
        return (
          <div className="w-full h-full flex items-center px-2" style={{ textAlign: component.textAlign }}>
            <span style={{ fontSize: component.fontSize, color: component.color }}>
              {component.text || '文本'}
            </span>
          </div>
        );
      case 'image':
        return (
          <img
            src={component.imageUrl || 'https://via.placeholder.com/200x100'}
            alt="组件图片"
            className="w-full h-full object-contain"
          />
        );
      case 'button':
        return (
          <button
            className="w-full h-full rounded-md font-medium"
            style={{ backgroundColor: component.buttonBgColor, color: component.buttonTextColor }}
          >
            {component.buttonText || '按钮'}
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onMouseDown={handleMouseDown}
      className={`absolute transition-all ${
        isSelected ? 'ring-2 ring-blue-500 z-50' : 'hover:ring-2 hover:ring-gray-400'
      }`}
      style={{
        left: `${component.x}%`,
        top: `${component.y}%`,
        width: `${component.width}%`,
        height: `${component.height}%`,
        zIndex: component.zIndex,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
    >
      <div className="w-full h-full relative">
        {renderContent()}

        {/* 缩放控制点 */}
        {isSelected && (
          <>
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-nwse-resize" onMouseDown={handleResize('top-left')} />
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-ns-resize" onMouseDown={handleResize('top')} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-nesw-resize" onMouseDown={handleResize('top-right')} />
            <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-ew-resize" onMouseDown={handleResize('right')} />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-nwse-resize" onMouseDown={handleResize('bottom-right')} />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-ns-resize" onMouseDown={handleResize('bottom')} />
            <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-nesw-resize" onMouseDown={handleResize('bottom-left')} />
            <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-3 h-3 bg-blue-500 border-white border-2 rounded-full cursor-ew-resize" onMouseDown={handleResize('left')} />
          </>
        )}
      </div>
    </div>
  );
};

export default CanvasComponent;
