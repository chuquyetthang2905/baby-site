#!/usr/bin/env python3
"""
Tiện ích nhỏ: Tự động quét tất cả ảnh bạn thả vào html/assets/images/
và in ra đoạn mảng `photos: [...]` để dán nhanh vào html/config.js (rất tiện khi có 20-50+ ảnh!).
Cách dùng: python3 generate-photos.py
"""
import json
import os

IMG_DIR = os.path.join(os.path.dirname(__file__), "html", "assets", "images")
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
TAGS = ["Đáng yêu", "Cười tươi", "Kỷ niệm", "Ngủ ngoan"]
TITLES = [
    "Khoảnh khắc cưng xỉu ✨",
    "Thiên thần nhỏ của cả nhà 👼",
    "Nụ cười tỏa nắng ☀️",
    "Bé ngoan đáng yêu 🧸",
    "Kỷ niệm ngọt ngào 🌸",
    "Nhìn là muốn nựng liền 💛"
]

if not os.path.isdir(IMG_DIR):
    print("Không tìm thấy thư mục:", IMG_DIR)
    raise SystemExit(1)

files = [f for f in sorted(os.listdir(IMG_DIR)) if os.path.splitext(f)[1].lower() in EXTS]
entries = []
for i, fname in enumerate(files):
    entries.append({
        "src": f"assets/images/{fname}",
        "title": TITLES[i % len(TITLES)],
        "caption": "Mỗi ngày lớn khôn của con là một điều kỳ diệu 🌈",
        "secretNote": "Chúc bé yêu luôn khỏe mạnh, hay ăn chóng lớn và cười thật tươi mỗi ngày nhé! 💛",
        "tag": TAGS[i % len(TAGS)]
    })

print(f"// Tìm thấy {len(entries)} ảnh trong html/assets/images/:")
print("photos: " + json.dumps(entries, ensure_ascii=False, indent=2) + ",")
