import React, { useState } from 'react';
import QRCodePreview from './QRCodePreview';

const QRCodeGenerator = () => {
  const [content, setContent] = useState('');
  const [qrData, setQrData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      setQrData({
        content: content.trim(),
        size: 300,
        color: '#000000',
        background: '#ffffff',
        format: 'png'
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 输入区域 */}
        <div className="lg:w-1/2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="content" className="block text-lg font-medium text-gray-700 mb-2">
                  输入文本内容
                </label>
                <textarea
                  id="content"
                  rows="8"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  placeholder="请输入要生成二维码的文本内容..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 transform hover:scale-105"
                >
                  生成二维码
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 预览区域 */}
        <div className="lg:w-1/2">
          <div className="bg-white rounded-lg shadow-md p-6 h-full">
            <h2 className="text-lg font-medium text-gray-700 mb-4">二维码预览</h2>
            {qrData ? (
              <QRCodePreview qrData={qrData} />
            ) : (
              <div className="flex items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">请输入文本内容并点击生成二维码</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeGenerator;