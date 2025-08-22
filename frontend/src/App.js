import React from 'react';
import './App.css';
import QRCodeGenerator from './components/QRCodeGenerator';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1 className="text-3xl font-bold text-center py-6 text-gray-800">
          全能二维码生成器
        </h1>
      </header>
      <main>
        <QRCodeGenerator />
      </main>
    </div>
  );
}

export default App;