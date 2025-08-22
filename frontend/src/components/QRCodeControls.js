import React, { useState } from 'react';

const QRCodeControls = ({ qrData, onChange }) => {
  const [activeTab, setActiveTab] = useState('color');

  const handleChange = (field, value) => {
    onChange({ [field]: value });
  };

  return (
    <div className="space-y-4">
      {/* 标签页 */}
      <div className="flex border-b">
        <button
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'color' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('color')}
        >
          颜色
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'size' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('size')}
        >
          尺寸
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'format' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('format')}
        >
          格式
        </button>
      </div>

      {/* 颜色控制 */}
      {activeTab === 'color' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              前景色
            </label>
            <div className="flex items-center">
              <input
                type="color"
                value={qrData.color}
                onChange={(e) => handleChange('color', e.target.value)}
                className="w-10 h-10 border border-gray-300 rounded-md cursor-pointer"
              />
              <span className="ml-2 text-sm text-gray-500">{qrData.color}</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              背景色
            </label>
            <div className="flex items-center">
              <input
                type="color"
                value={qrData.background}
                onChange={(e) => handleChange('background', e.target.value)}
                className="w-10 h-10 border border-gray-300 rounded-md cursor-pointer"
              />
              <span className="ml-2 text-sm text-gray-500">{qrData.background}</span>
            </div>
          </div>
        </div>
      )}

      {/* 尺寸控制 */}
      {activeTab === 'size' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            尺寸: {qrData.size}px
          </label>
          <input
            type="range"
            min="100"
            max="1000"
            value={qrData.size}
            onChange={(e) => handleChange('size', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>100px</span>
            <span>1000px</span>
          </div>
        </div>
      )}

      {/* 格式控制 */}
      {activeTab === 'format' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            输出格式
          </label>
          <div className="grid grid-cols-3 gap-2">
            {['png', 'jpg', 'svg'].map((format) => (
              <button
                key={format}
                className={`py-2 px-3 rounded-md text-sm font-medium transition duration-200 ${
                  qrData.format === format
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => handleChange('format', format)}
              >
                {format.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QRCodeControls;