import React, { useState, useEffect } from 'react';
import axios from 'axios';
import QRCodeControls from './QRCodeControls';

const QRCodePreview = ({ qrData }) => {
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentQrData, setCurrentQrData] = useState(qrData);
  const [showControls, setShowControls] = useState(false);

  // 当qrData变化时更新currentQrData
  useEffect(() => {
    setCurrentQrData(qrData);
  }, [qrData]);

  // 生成二维码预览
  useEffect(() => {
    const generatePreview = async () => {
      setLoading(true);
      try {
        const response = await axios.post('http://localhost:8000/api/v1/qr/generate', currentQrData, {
          responseType: 'blob'
        });
        
        const imageUrl = URL.createObjectURL(response.data);
        setPreviewUrl(imageUrl);
      } catch (error) {
        console.error('生成二维码失败:', error);
      } finally {
        setLoading(false);
      }
    };

    if (currentQrData) {
      generatePreview();
    }
  }, [currentQrData]);

  const handleControlChange = (newData) => {
    setCurrentQrData({ ...currentQrData, ...newData });
  };

  return (
    <div className="flex flex-col items-center">
      {/* 二维码显示区域 */}
      <div className="mb-6 flex items-center justify-center w-full">
        {loading ? (
          <div className="flex items-center justify-center w-64 h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : previewUrl ? (
          <img 
            src={previewUrl} 
            alt="二维码预览" 
            className="max-w-full transition-all duration-300 ease-in-out"
            style={{ maxHeight: '400px' }}
          />
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg w-64 h-64 flex items-center justify-center">
            <span className="text-gray-500">无法生成预览</span>
          </div>
        )}
      </div>

      {/* 控制区域切换按钮 */}
      <div className="w-full mb-4">
        <button
          onClick={() => setShowControls(!showControls)}
          className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700 font-medium transition duration-200 flex items-center justify-center"
        >
          <span>{showControls ? '收起' : '展开'}样式设置</span>
          <svg 
            className={`ml-2 transition-transform duration-200 ${showControls ? 'rotate-180' : ''}`} 
            width="16" 
            height="16" 
            viewBox="0 0 16 16"
          >
            <path fill="currentColor" d="M8 12L3 7h10l-5 5z"/>
          </svg>
        </button>
      </div>

      {/* 控制区域 */}
      <div className={`w-full transition-all duration-300 ease-in-out overflow-hidden ${showControls ? 'max-h-screen' : 'max-h-0'}`}>
        {showControls && (
          <div className="border-t pt-4">
            <QRCodeControls 
              qrData={currentQrData} 
              onChange={handleControlChange} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default QRCodePreview;