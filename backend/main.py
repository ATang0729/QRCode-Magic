from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import qr_code

app = FastAPI(
    title="全能二维码生成器 API",
    description="一个功能丰富的二维码生成和自定义工具的API",
    version="1.0.0"
)

# 配置CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 在生产环境中应该指定具体的域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 包含路由
app.include_router(qr_code.router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "欢迎使用全能二维码生成器 API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}