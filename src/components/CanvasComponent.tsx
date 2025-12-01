import React, { useState, useRef, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { useEditorStore } from '../store';
import { Component } from '../types';

interface CanvasComponentProps {
  component: Component;
  isSelected: boolean;
}

const CanvasComponent: React.FC<CanvasComponentProps> = ({ component, isSelected }) => {
  const { moveComponent, resizeComponent, selectComponent, updateComponent } = useEditorStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string | null>(null);
  const componentRef = useRef<HTMLDivElement>(null);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const resizeStartPos = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: component.id,
    data: { component },
  });

  // 处理组件点击事件
  const handleComponentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectComponent(component.id);
  };

  // 处理鼠标按下事件（移动组件）
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isResizing) return;
    
    e.stopPropagation();
    setIsDragging(true);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    
    // 如果组件未被选中，则选中它
    if (!isSelected) {
      selectComponent(component.id);
    }
  };

  // 处理鼠标移动事件（移动组件）
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !componentRef.current) return;

      const canvas = componentRef.current.closest('#canvas');
      if (!canvas) return;

      const canvasRect = canvas.getBoundingClientRect();
      const deltaX = e.clientX - dragStartPos.current.x;
      const deltaY = e.clientY - dragStartPos.current.y;

      // 计算新的位置（相对百分比）
      const newX = Math.max(0, Math.min(100 - component.width, component.x + (deltaX / canvasRect.width) * 100));
      const newY = Math.max(0, Math.min(100 - component.height, component.y + (deltaY / canvasRect.height) * 100));

      // 更新组件位置
      moveComponent(component.id, newX, newY);

      // 更新拖拽起始位置
      dragStartPos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setResizeDirection(null);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, component, moveComponent, resizeComponent]);

  // 处理 resize 手柄的鼠标按下事件
  const handleResizeMouseDown = (e: React.MouseEvent, direction: string) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    resizeStartPos.current = { 
      x: e.clientX, 
      y: e.clientY, 
      width: component.width, 
      height: component.height 
    };
  };

  // 处理 resize 逻辑
  useEffect(() => {
    const handleResizeMouseMove = (e: MouseEvent) => {
      if (!isResizing || !resizeDirection || !componentRef.current) return;

      const canvas = componentRef.current.closest('#canvas');
      if (!canvas) return;

      const canvasRect = canvas.getBoundingClientRect();
      const deltaX = e.clientX - resizeStartPos.current.x;
      const deltaY = e.clientY - resizeStartPos.current.y;

      let newWidth = resizeStartPos.current.width;
      let newHeight = resizeStartPos.current.height;
      let newX = component.x;
      let newY = component.y;

      // 根据 resize 方向计算新的尺寸和位置
      switch (resizeDirection) {
        case 'nw':
          newWidth = Math.max(5, Math.min(100 - newX, resizeStartPos.current.width - (deltaX / canvasRect.width) * 100));
          newHeight = Math.max(5, Math.min(100 - newY, resizeStartPos.current.height - (deltaY / canvasRect.height) * 100));
          newX = component.x + (resizeStartPos.current.width - newWidth);
          newY = component.y + (resizeStartPos.current.height - newHeight);
          break;
        case 'ne':
          newWidth = Math.max(5, Math.min(100 - newX, resizeStartPos.current.width + (deltaX / canvasRect.width) * 100));
          newHeight = Math.max(5, Math.min(100 - newY, resizeStartPos.current.height - (deltaY / canvasRect.height) * 100));
          newY = component.y + (resizeStartPos.current.height - newHeight);
          break;
        case 'sw':
          newWidth = Math.max(5, Math.min(100 - newX, resizeStartPos.current.width - (deltaX / canvasRect.width) * 100));
          newHeight = Math.max(5, Math.min(100 - newY, resizeStartPos.current.height + (deltaY / canvasRect.height) * 100));
          newX = component.x + (resizeStartPos.current.width - newWidth);
          break;
        case 'se':
          newWidth = Math.max(5, Math.min(100 - newX, resizeStartPos.current.width + (deltaX / canvasRect.width) * 100));
          newHeight = Math.max(5, Math.min(100 - newY, resizeStartPos.current.height + (deltaY / canvasRect.height) * 100));
          break;
      }

      // 更新组件尺寸和位置
      resizeComponent(component.id, newWidth, newHeight);
      if (newX !== component.x || newY !== component.y) {
        moveComponent(component.id, newX, newY);
      }
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleResizeMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleResizeMouseMove);
    };
  }, [isResizing, resizeDirection, component, resizeComponent, moveComponent]);

  // 渲染组件内容
  const renderComponentContent = () => {
    switch (component.type) {
      case 'text':
        return (
          <div
            className="w-full h-full flex items-center justify-center p-2 overflow-hidden"
            style={{
              color: component.props.color || '#000000',
              fontSize: `${component.props.fontSize || 16}px`,
            }}
          >
            {component.props.text || '这是一段文本'}
          </div>
        );
      case 'image':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <img
              src={component.props.imageUrl || 'https://via.placeholder.com/300x100'}
              alt="组件图片"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        );
      case 'button':
        return (
          <button
            className="w-full h-full px-4 py-2 rounded-md font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: component.props.backgroundColor || '#007bff',
              color: component.props.color || '#ffffff',
              fontSize: `${component.props.fontSize || 14}px`,
            }}
          >
            {component.props.buttonText || '按钮'}
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={(node) => {
        setNodeRef(node);
        componentRef.current = node as HTMLDivElement;
      }}
      className={`absolute transition-all duration-100 ${
        isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:ring-1 hover:ring-gray-300'
      }`}
      style={{
        left: `${component.x}%`,
        top: `${component.y}%`,
        width: `${component.width}%`,
        height: `${component.height}%`,
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
      }}
      onClick={handleComponentClick}
      onMouseDown={handleMouseDown}
      {...attributes}
      {...listeners}
    >
      {/* 组件内容 */}
      <div className="w-full h-full bg-white border border-gray-200 rounded-md overflow-hidden">
        {renderComponentContent()}
      </div>
      
      {/* 选中时显示 resize 手柄 */}
      {isSelected && (
        <>
          {/* 左上角 */}
          <div
            className="absolute -top-2 -left-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-nwse-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'nw')}
          />
          {/* 右上角 */}
          <div
            className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-nesw-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'ne')}
          />
          {/* 左下角 */}
          <div
            className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-nesw-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'sw')}
          />
          {/* 右下角 */}
          <div
            className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-nwse-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'se')}
          />
        </>
      )}
    </div>
  );
};

export default CanvasComponent;