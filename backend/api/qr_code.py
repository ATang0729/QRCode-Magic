from fastapi import APIRouter, Query
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel
from typing import Optional
from services import qr_generator
import io

router = APIRouter(prefix="/qr", tags=["二维码"])

class QRCodeRequest(BaseModel):
    content: str
    size: Optional[int] = Query(300, ge=50, le=2000)
    color: Optional[str] = Query("#000000")
    background: Optional[str] = Query("#ffffff")
    format: Optional[str] = Query("png", regex="^(png|jpg|svg)$")

@router.post("/generate")
async def generate_qr_code(request: QRCodeRequest):
    """
    生成二维码
    """
    try:
        if request.format.lower() == "svg":
            svg_content = qr_generator.generate_svg_qr(
                content=request.content,
                size=request.size,
                color=request.color,
                background=request.background
            )
            return StreamingResponse(
                io.StringIO(svg_content),
                media_type="image/svg+xml",
                headers={"Content-Disposition": f"inline; filename=qr_code.svg"}
            )
        else:
            image_bytes = qr_generator.generate_image_qr(
                content=request.content,
                size=request.size,
                color=request.color,
                background=request.background,
                format=request.format
            )
            return StreamingResponse(
                io.BytesIO(image_bytes),
                media_type=f"image/{request.format}",
                headers={"Content-Disposition": f"inline; filename=qr_code.{request.format}"}
            )
    except Exception as e:
        return JSONResponse(
            status_code=400,
            content={"message": f"生成二维码失败: {str(e)}"}
        )