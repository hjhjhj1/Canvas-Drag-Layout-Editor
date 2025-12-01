import React, { useState, useRef } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Component } from '../types/component';
import { useEditorStore } from '../store/useEditorStore';

interface CanvasComponentProps {
  component: Component;
}

const CanvasComponent: React.FC<CanvasComponentProps> = ({ component }) => {
  const { selectedComponentId, selectComponent, moveComponent, resizeComponent, removeComponent } = useEditorStore();
  
  const [isResizing, setIsResizing] = useState(false);
  const [startSize, setStartSize] = useState({ width: 0, height: 0 });
  const [startMousePos, setStartMousePos] = useState({ x: 0, y: 0 });
  
  const componentRef = useRef<HTMLDivElement>(null);
  
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ 
    id: component.id 
  });

  const isSelected = selectedComponentId === component.id;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectComponent(component.id);
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    setIsResizing(true);
    setStartSize({ width: component.width, height: component.height });
    setStartMousePos({ x: e.clientX, y: e.clientY });
  };

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const canvasElement = document.getElementById('canvas');
      if (!canvasElement) return;

      const rect = canvasElement.getBoundingClientRect();
      
      const deltaX = e.clientX - startMousePos.x;
      const deltaY = e.clientY - startMousePos.y;
      
      const newWidth = Math.max(5, Math.min(100, startSize.width + (deltaX / rect.width) * 100));
      const newHeight = Math.max(5, Math.min(100, startSize.height + (deltaY / rect.height) * 100));
      
      resizeComponent(component.id, newWidth, newHeight);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, startMousePos, startSize, resizeComponent, component.id]);

  const handleDelete = () => {
    if (window.confirm('确定要删除这个组件吗？')) {
      removeComponent(component.id);
    }
  };

  const renderComponentContent = () => {
    switch (component.type) {
      case 'text':
        return (
          <div 
            className="w-full h-full flex items-center p-2" 
            style={{
              fontSize: `${component.props.fontSize || 16}px`,
              color: component.props.color || '#000000',
              textAlign: component.props.textAlign || 'left',
            }}
          >
            {component.props.text || '文本内容'}
          </div>
        );

      case 'image':
        return (
          <div className="w-full h-full flex items-center justify-center p-2">
            <img 
              src={component.props.imageUrl || 'https://via.placeholder.com/300x200'} 
              alt="组件图片" 
              className="max-w-full max-h-full object-contain" 
            />
          </div>
        );

      case 'button':
        return (
          <button 
            className="w-full h-full flex items-center justify-center px-4 py-2 rounded-md font-medium text-white" 
            style={{
              backgroundColor: component.props.backgroundColor || '#1890ff',
              borderColor: component.props.borderColor || '#1890ff',
              borderRadius: `${component.props.borderRadius || 4}px`,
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
        componentRef.current = node;
        setNodeRef(node);
      }}
      {...listeners}
      {...attributes}
      className={`absolute cursor-move transition-all ${
        isSelected ? 'ring-2 ring-blue-500 z-10' : 'z-0'
      }`}
      style={{
        left: `${component.x}%`,
        top: `${component.y}%`,
        width: `${component.width}%`,
        height: `${component.height}%`,
      }}
      onMouseDown={handleMouseDown}
    >
      {renderComponentContent()}
      
      {isSelected && (
        <>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full cursor-pointer" onClick={handleDelete}></div>
          <div 
            className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full cursor-nwse-resize" 
            onMouseDown={handleResizeMouseDown}
          ></div>
        </>
      )}
    </div>
  );
};

export default CanvasComponent;