import React from 'react';
import { useEditorStore } from '../store';

const Toolbar: React.FC = () => {
  const { undo, redo, components, history } = useEditorStore();
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  return (
    <div className="h-14 bg-white border-b border-gray-200 px-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <h1 className="text-xl font-bold text-gray-800 mr-4">画布拖拽排版器</h1>
        
        {/* 撤销/重做按钮 */}
        <button
          onClick={undo}
          disabled={!canUndo}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 ${
            canUndo 
              ? 'bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2' 
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          撤销 (Ctrl+Z)
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 ${
            canRedo 
              ? 'bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2' 
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          重做 (Ctrl+Y)
        </button>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* 组件数量统计 */}
        <div className="text-sm text-gray-600">
          组件数量: {components.length}
        </div>
        
        {/* 历史记录统计 */}
        <div className="text-sm text-gray-600">
          历史记录: {history.past.length} 步
        </div>
      </div>
    </div>
  );
};

export default Toolbar;