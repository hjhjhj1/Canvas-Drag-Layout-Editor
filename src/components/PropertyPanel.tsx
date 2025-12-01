import React from 'react';
import { useEditorStore } from '../store/useEditorStore';
import { ComponentType } from '../types/component';

const PropertyPanel: React.FC = () => {
  const { selectedComponentId, components, updateComponent } = useEditorStore();

  const selectedComponent = components.find(c => c.id === selectedComponentId);

  if (!selectedComponent) {
    return (
      <div className="w-80 bg-gray-50 border-l border-gray-200 p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-4">属性面板</h2>
        <p className="text-gray-500 text-sm">请选择一个组件</p>
      </div>
    );
  }

  const handlePropChange = (key: string, value: any) => {
    updateComponent(selectedComponent.id, {
      props: {
        ...selectedComponent.props,
        [key]: value,
      },
    });
  };

  const renderPropertyFields = () => {
    switch (selectedComponent.type) {
      case 'text':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                文本内容
              </label>
              <input
                type="text"
                value={selectedComponent.props.text || ''}
                onChange={(e) => handlePropChange('text', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                字体大小 (px)
              </label>
              <input
                type="number"
                value={selectedComponent.props.fontSize || 16}
                onChange={(e) => handlePropChange('fontSize', parseInt(e.target.value) || 16)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                颜色
              </label>
              <input
                type="color"
                value={selectedComponent.props.color || '#000000'}
                onChange={(e) => handlePropChange('color', e.target.value)}
                className="w-full h-10 rounded-md cursor-pointer"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                文本对齐
              </label>
              <select
                value={selectedComponent.props.textAlign || 'left'}
                onChange={(e) => handlePropChange('textAlign', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="left">左对齐</option>
                <option value="center">居中</option>
                <option value="right">右对齐</option>
              </select>
            </div>
          </>
        );

      case 'image':
        return (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              图片URL
            </label>
            <input
              type="text"
              value={selectedComponent.props.imageUrl || ''}
              onChange={(e) => handlePropChange('imageUrl', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>
        );

      case 'button':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                按钮文本
              </label>
              <input
                type="text"
                value={selectedComponent.props.buttonText || ''}
                onChange={(e) => handlePropChange('buttonText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                背景颜色
              </label>
              <input
                type="color"
                value={selectedComponent.props.backgroundColor || '#1890ff'}
                onChange={(e) => handlePropChange('backgroundColor', e.target.value)}
                className="w-full h-10 rounded-md cursor-pointer"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                边框颜色
              </label>
              <input
                type="color"
                value={selectedComponent.props.borderColor || '#1890ff'}
                onChange={(e) => handlePropChange('borderColor', e.target.value)}
                className="w-full h-10 rounded-md cursor-pointer"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                边框圆角 (px)
              </label>
              <input
                type="number"
                value={selectedComponent.props.borderRadius || 4}
                onChange={(e) => handlePropChange('borderRadius', parseInt(e.target.value) || 4)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold text-gray-800 mb-4">属性面板</h2>
      
      <div className="mb-6 p-3 bg-white rounded-md border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">组件类型</p>
        <p className="text-sm font-medium text-gray-700">
          {selectedComponent.type === 'text' ? '文本' : 
           selectedComponent.type === 'image' ? '图片' : 
           selectedComponent.type === 'button' ? '按钮' : selectedComponent.type}
        </p>
      </div>

      {renderPropertyFields()}

      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-1">位置</p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-gray-500 mb-1">X</label>
            <input
              type="number"
              value={selectedComponent.x}
              onChange={(e) => updateComponent(selectedComponent.id, { x: parseFloat(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Y</label>
            <input
              type="number"
              value={selectedComponent.y}
              onChange={(e) => updateComponent(selectedComponent.id, { y: parseFloat(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-1">大小</p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-gray-500 mb-1">宽度</label>
            <input
              type="number"
              value={selectedComponent.width}
              onChange={(e) => updateComponent(selectedComponent.id, { width: parseFloat(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">高度</label>
            <input
              type="number"
              value={selectedComponent.height}
              onChange={(e) => updateComponent(selectedComponent.id, { height: parseFloat(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;