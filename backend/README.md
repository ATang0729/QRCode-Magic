# 后端服务

## 技术栈
- Python 3.8+
- FastAPI
- uvicorn (ASGI服务器)
- python-qrcode

## 项目结构
```
backend/
├── main.py          # 应用入口
├── api/             # API路由
├── services/        # 业务逻辑
├── models/          # 数据模型
├── utils/           # 工具函数
└── requirements.txt # 依赖列表
```

## 开发指南

### 安装依赖
```bash
pip install -r requirements.txt
```

### 运行服务
```bash
uvicorn main:app --reload
```

服务将运行在 `http://localhost:8000`