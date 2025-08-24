# 全能二维码生成器

一个功能丰富的二维码生成和自定义工具。

## 快速开始
1. 克隆项目到本地
```bash
git clone https://github.com/your-username/QRCode-Magic.git
```
2. 安装依赖并部署
```bash
cd QRCode-Magic/backend
pip install -r requirements.txt
uvicorn main:app --reload

cd ../frontend
npm install
npm start
```

## 项目结构

```
QRCode-Magic/
├── backend/          # 后端服务
├── frontend/         # 前端界面
├── docs/             # 项目文档
├── tests/            # 测试代码
└── public/           # 静态资源文件
```

## 功能特性

1. 文本转二维码编码
2. 多种导出格式支持 (JPG, PNG, SVG)
3. 全面的样式自定义选项
4. 实时预览功能
5. 丝滑流畅的动画效果

## 技术栈

### 后端
- Python/FastAPI
- qrcode库用于生成二维码

### 前端
- React.js
- TailwindCSS 用于样式设计

## 开发指南

请查看各目录下的README文件获取详细开发指南。