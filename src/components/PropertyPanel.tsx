import React from 'react';
import { useEditorStore } from '../store/useEditorStore';
import { ComponentProps } from '../types';

const PropertyPanel: React.FC = () => {
  const { selectedComponentId, components, dispatch, canUndo, canRedo } = useEditorStore();
  const selectedComponent = components.find(c => c.id === selectedComponentId);

  const handlePropertyChange = (key: keyof ComponentProps, value: any) => {
    if (selectedComponent) {
      dispatch({ type: 'updateComponent', payload: { id: selectedComponent.id, [key]: value } });
    }
  };

  const handleDelete = () => {
    if (selectedComponent) {
      dispatch({ type: 'deleteComponent', payload: { id: selectedComponent.id } });
    }
  };

  const handleUndo = () => {
    dispatch({ type: 'undo' });
  };

  const handleRedo = () => {
    dispatch({ type: 'redo' });
  };

  if (!selectedComponent) {
    return (
      <div className="w-80 bg-gray-50 border-l border-gray-200 p-4">
        <h2 className="text-lg font-bold mb-4">属性面板</h2>
        <div className="text-gray-500 text-center mt-8">
          请选择一个组件
        </div>
        
        <div className="mt-8 flex gap-2">
          <button
            onClick={handleUndo}
            disabled={!canUndo()}
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            ↶ 撤销
          </button>
          <button
            onClick={handleRedo}
            disabled={!canRedo()}
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            ↷ 重做
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-4">属性面板</h2>
      
      {/* 操作按钮 */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={handleUndo}
          disabled={!canUndo()}
          className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          ↶ 撤销
        </button>
        <button
          onClick={handleRedo}
          disabled={!canRedo()}
          className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          ↷ 重做
        </button>
      </div>

      <button
        onClick={handleDelete}
        className="w-full px-4 py-2 bg-red-500 text-white rounded-lg mb-6"
      >
        🗑️ 删除组件
      </button>

      {/* 基础属性 */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">位置与尺寸</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">X: {selectedComponent.x.toFixed(1)}%</label>
              <input
                type="range"
                min="0"
                max={100 - selectedComponent.width}
                step="0.1"
                value={selectedComponent.x}
                onChange={(e) => handlePropertyChange('x', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Y: {selectedComponent.y.toFixed(1)}%</label>
              <input
                type="range"
                min="0"
                max={100 - selectedComponent.height}
                step="0.1"
                value={selectedComponent.y}
                onChange={(e) => handlePropertyChange('y', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">宽度: {selectedComponent.width.toFixed(1)}%</label>
              <input
                type="range"
                min="5"
                max={100 - selectedComponent.x}
                step="0.1"
                value={selectedComponent.width}
                onChange={(e) => handlePropertyChange('width', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">高度: {selectedComponent.height.toFixed(1)}%</label>
              <input
                type="range"
                min="5"
                max={100 - selectedComponent.y}
                step="0.1"
                value={selectedComponent.height}
                onChange={(e) => handlePropertyChange('height', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">层级</label>
          <input
            type="number"
            value={selectedComponent.zIndex}
            onChange={(e) => handlePropertyChange('zIndex', parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        {/* 文本属性 */}
        {selectedComponent.type === 'text' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">文本内容</label>
              <input
                type="text"
                value={selectedComponent.text}
                onChange={(e) => handlePropertyChange('text', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">字号</label>
              <input
                type="number"
                value={selectedComponent.fontSize}
                onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value) || 16)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">颜色</label>
              <input
                type="color"
                value={selectedComponent.color}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="w-full h-10 border-0 p-0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">对齐方式</label>
              <select
                value={selectedComponent.textAlign}
                onChange={(e) => handlePropertyChange('textAlign', e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="left">左对齐</option>
                <option value="center">居中</option>
                <option value="right">右对齐</option>
              </select>
            </div>
          </div>
        )}

        {/* 图片属性 */}
        {selectedComponent.type === 'image' && (
          <div>
            <label className="block text-sm font-medium mb-1">图片地址</label>
            <input
              type="text"
              value={selectedComponent.imageUrl}
              onChange={(e) => handlePropertyChange('imageUrl', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        )}

        {/* 按钮属性 */}
        {selectedComponent.type === 'button' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">按钮文本</label>
              <input
                type="text"
                value={selectedComponent.buttonText}
                onChange={(e) => handlePropertyChange('buttonText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">背景颜色</label>
              <input
                type="color"
                value={selectedComponent.buttonBgColor}
                onChange={(e) => handlePropertyChange('buttonBgColor', e.target.value)}
                className="w-full h-10 border-0 p-0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">文本颜色</label>
              <input
                type="color"
                value={selectedComponent.buttonTextColor}
                onChange={(e) => handlePropertyChange('buttonTextColor', e.target.value)}
                className="w-full h-10 border-0 p-0"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyPanel;
