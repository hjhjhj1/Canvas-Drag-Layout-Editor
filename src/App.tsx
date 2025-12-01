import React from 'react';
import ComponentPanel from './components/ComponentPanel';
import Canvas from './components/Canvas';
import PropertyPanel from './components/PropertyPanel';

const App: React.FC = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <ComponentPanel />
      <Canvas />
      <PropertyPanel />
    </div>
  );
};

export default App;