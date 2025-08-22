import qrcode
from qrcode.image.svg import SvgImage
from PIL import Image
import io

def generate_image_qr(content: str, size: int, color: str, background: str, format: str) -> bytes:
    """
    生成PNG或JPG格式的二维码
    """
    # 创建二维码实例
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    
    # 添加数据
    qr.add_data(content)
    qr.make(fit=True)
    
    # 转换颜色格式
    fg_color = tuple(bytes.fromhex(color.lstrip('#')))
    bg_color = tuple(bytes.fromhex(background.lstrip('#')))
    
    # 创建图像
    img = qr.make_image(fill_color=fg_color, back_color=bg_color)
    
    # 转换为RGB模式（对于JPG格式）
    if format.lower() == "jpg":
        img = img.convert("RGB")
    
    # 调整大小
    img = img.resize((size, size), Image.LANCZOS)
    
    # 保存到字节流
    img_byte_arr = io.BytesIO()
    img.save(img_byte_arr, format=format.upper())
    img_byte_arr.seek(0)
    
    return img_byte_arr.getvalue()

def generate_svg_qr(content: str, size: int, color: str, background: str) -> str:
    """
    生成SVG格式的二维码
    """
    # 创建二维码实例
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    
    # 添加数据
    qr.add_data(content)
    qr.make(fit=True)
    
    # 创建SVG图像
    img = qr.make_image(image_factory=SvgImage, fill_color=color, back_color=background)
    
    # 将图像转换为字符串
    img_byte_arr = io.BytesIO()
    img.save(img_byte_arr)
    img_byte_arr.seek(0)
    
    return img_byte_arr.getvalue().decode('utf-8')