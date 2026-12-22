"""Пересобирает все иконки проекта. Запуск из любой папки: python tools/build_icons.py
Нужен Pillow: pip install pillow
Исходники: docs/icon-gradient.png (крупные размеры), docs/icon-chameleon.png (16 и 32 px)."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
full = Image.open(ROOT / "docs/icon-gradient.png").convert("RGBA")
small = Image.open(ROOT / "docs/icon-chameleon.png").convert("RGBA")


def render(size):
    source = small if size <= 32 else full
    return source.resize((size, size), Image.LANCZOS)


for size in (16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384, 512):
    render(size).save(ROOT / f"src/img/icon-{size}x{size}.png")

# favicon.ico: вкладке браузера нужен только хамелеон
small.save(ROOT / "src/img/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("Иконки собраны")
