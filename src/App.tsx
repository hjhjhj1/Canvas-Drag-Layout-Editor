import React, { useEffect } from 'react';
import Toolbar from './components/Toolbar';
import ComponentPanel from './components/ComponentPanel';
import Canvas from './components/Canvas';
import PropertyPanel from './components/PropertyPanel';
import { useEditorStore } from './store';

const App: React.FC = () => {
  const { undo, redo } = useEditorStore();

  // 添加键盘快捷键支持
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 撤销: Ctrl+Z
      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        undo();
      }
      
      // 重做: Ctrl+Y 或 Ctrl+Shift+Z
      if ((e.ctrlKey && e.key === 'y') || (e.ctrlKey && e.shiftKey && e.key === 'z')) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      {/* 顶部工具栏 */}
      <Toolbar />
      
      {/* 主内容区域 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 左侧组件面板 */}
        <ComponentPanel />
        
        {/* 中间画布 */}
        <Canvas />
        
        {/* 右侧属性面板 */}
        <PropertyPanel />
      </div>
    </div>
  );
};

export default App;