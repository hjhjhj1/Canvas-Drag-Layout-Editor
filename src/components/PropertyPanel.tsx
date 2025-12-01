import React, { useState, useEffect } from 'react';
import { useEditorStore } from '../store';
import { ComponentType } from '../types';

const PropertyPanel: React.FC = () => {
  const { selectedComponentId, components, updateComponent, deleteComponent } = useEditorStore();
  const [localProps, setLocalProps] = useState<any>({});

  // 找到选中的组件
  const selectedComponent = components.find((comp) => comp.id === selectedComponentId);

  // 当选中组件变化时，更新本地属性状态
  useEffect(() => {
    if (selectedComponent) {
      setLocalProps({ ...selectedComponent.props });
    } else {
      setLocalProps({});
    }
  }, [selectedComponent]);

  // 处理属性变化
  const handlePropChange = (key: string, value: any) => {
    setLocalProps((prev: any) => ({ ...prev, [key]: value }));
    
    // 延迟更新到 store，避免频繁更新
    clearTimeout((window as any).propUpdateTimeout);
    (window as any).propUpdateTimeout = setTimeout(() => {
      if (selectedComponentId) {
        updateComponent(selectedComponentId, { props: localProps });
      }
    }, 100);
  };

  // 处理位置变化
  const handlePositionChange = (key: 'x' | 'y', value: number) => {
    if (selectedComponentId && value >= 0 && value <= 100) {
      updateComponent(selectedComponentId, { [key]: value });
    }
  };

  // 处理尺寸变化
  const handleSizeChange = (key: 'width' | 'height', value: number) => {
    if (selectedComponentId && value >= 5 && value <= 100) {
      updateComponent(selectedComponentId, { [key]: value });
    }
  };

  // 处理删除组件
  const handleDeleteComponent = () => {
    if (selectedComponentId && window.confirm('确定要删除这个组件吗？')) {
      deleteComponent(selectedComponentId);
    }
  };

  // 如果没有选中组件，显示提示信息
  if (!selectedComponent) {
    return (
      <div className="w-80 h-full bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-gray-800">属性面板</h2>
        <div className="text-center text-gray-500 mt-10">
          <p>请选中一个组件来查看和修改其属性</p>
        </div>
      </div>
    );
  }

  // 渲染组件类型对应的属性
  const renderComponentProps = () => {
    switch (selectedComponent.type) {
      case 'text':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                文本内容
              </label>
              <textarea
                value={localProps.text || ''}
                onChange={(e) => handlePropChange('text', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="请输入文本内容"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                字体颜色
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={localProps.color || '#000000'}
                  onChange={(e) => handlePropChange('color', e.target.value)}
                  className="w-10 h-10 border border-gray-300 rounded-md cursor-pointer"
                />
                <input
                  type="text"
                  value={localProps.color || '#000000'}
                  onChange={(e) => handlePropChange('color', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="#000000"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                字体大小 (px)
              </label>
              <input
                type="number"
                value={localProps.fontSize || 16}
                onChange={(e) => handlePropChange('fontSize', parseInt(e.target.value) || 16)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="12"
                max="72"
              />
            </div>
          </>
        );
      case 'image':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                图片 URL
              </label>
              <input
                type="text"
                value={localProps.imageUrl || ''}
                onChange={(e) => handlePropChange('imageUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="请输入图片 URL"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                图片预览
              </label>
              <div className="w-full h-40 border border-gray-300 rounded-md overflow-hidden bg-gray-100">
                {localProps.imageUrl ? (
                  <img
                    src={localProps.imageUrl}
                    alt="预览"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x100?text=Image+Error';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    请输入图片 URL 查看预览
                  </div>
                )}
              </div>
            </div>
          </>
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
                value={localProps.buttonText || ''}
                onChange={(e) => handlePropChange('buttonText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="请输入按钮文本"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                背景颜色
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={localProps.backgroundColor || '#007bff'}
                  onChange={(e) => handlePropChange('backgroundColor', e.target.value)}
                  className="w-10 h-10 border border-gray-300 rounded-md cursor-pointer"
                />
                <input
                  type="text"
                  value={localProps.backgroundColor || '#007bff'}
                  onChange={(e) => handlePropChange('backgroundColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="#007bff"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                文字颜色
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={localProps.color || '#ffffff'}
                  onChange={(e) => handlePropChange('color', e.target.value)}
                  className="w-10 h-10 border border-gray-300 rounded-md cursor-pointer"
                />
                <input
                  type="text"
                  value={localProps.color || '#ffffff'}
                  onChange={(e) => handlePropChange('color', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="#ffffff"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                字体大小 (px)
              </label>
              <input
                type="number"
                value={localProps.fontSize || 14}
                onChange={(e) => handlePropChange('fontSize', parseInt(e.target.value) || 14)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="12"
                max="32"
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-80 h-full bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800">属性面板</h2>
      
      {/* 组件基本信息 */}
      <div className="mb-6 p-3 bg-white border border-gray-200 rounded-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">组件类型</span>
          <span className="text-sm px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
            {selectedComponent.type === 'text' ? '文字' : 
             selectedComponent.type === 'image' ? '图片' : 
             selectedComponent.type === 'button' ? '按钮' : selectedComponent.type}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          ID: {selectedComponent.id}
        </div>
      </div>
      
      {/* 位置属性 */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">位置</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">X (%)</label>
            <input
              type="number"
              value={selectedComponent.x}
              onChange={(e) => handlePositionChange('x', parseFloat(e.target.value) || 0)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              min="0"
              max="100"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Y (%)</label>
            <input
              type="number"
              value={selectedComponent.y}
              onChange={(e) => handlePositionChange('y', parseFloat(e.target.value) || 0)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              min="0"
              max="100"
              step="0.1"
            />
          </div>
        </div>
      </div>
      
      {/* 尺寸属性 */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">尺寸</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">宽度 (%)</label>
            <input
              type="number"
              value={selectedComponent.width}
              onChange={(e) => handleSizeChange('width', parseFloat(e.target.value) || 5)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              min="5"
              max="100"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">高度 (%)</label>
            <input
              type="number"
              value={selectedComponent.height}
              onChange={(e) => handleSizeChange('height', parseFloat(e.target.value) || 5)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              min="5"
              max="100"
              step="0.1"
            />
          </div>
        </div>
      </div>
      
      {/* 组件类型特定属性 */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">组件属性</h3>
        {renderComponentProps()}
      </div>
      
      {/* 删除按钮 */}
      <div className="pt-4 border-t border-gray-200">
        <button
          onClick={handleDeleteComponent}
          className="w-full px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200"
        >
          删除组件
        </button>
      </div>
    </div>
  );
};

export default PropertyPanel;