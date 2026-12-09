# 🍼 Thế Giới Nhỏ Của Bé Yêu (`baby-site`)

Website kỷ niệm lung linh, ấm áp và dễ thương dành tặng **chị gái & em bé**, được tối ưu đặc biệt cho **album rất nhiều ảnh** và đóng gói sẵn Docker để cắm trực tiếp vào hệ thống **Gateway Nginx** trên EC2 của bạn.

## ✨ Tính năng nổi bật
- **👼 Bé Thiên Thần Nhỏ bay theo chuột**: Cánh vỗ nhẹ, vòng hào quang ấm áp, rắc bụi sao lấp lánh mỗi khi di chuột hoặc chạm.
- **🎵 Hộp Nhạc Ru Bé siêu dễ thương (3 giai điệu)**:
  1. `🌟 Ngôi Sao Nhỏ Lấp Lánh` (*Twinkle Twinkle Little Star*)
  2. `🌙 Khúc Hát Ru Ngọt Ngào` (*Brahms' Lullaby*)
  3. `🧸 Giai Điệu Em Bé Vui Tươi`
  *(Chạy 100% bằng Web Audio API nên mượt mà, không cần mạng hay file MP3 ngoài!)*
- **📸 Album Ảnh Tối Ưu Cho Rất Nhiều Ảnh (10–100+ ảnh)**:
  - **Lọc theo chủ đề**: `Tất cả`, `Đáng yêu`, `Cười tươi`, `Kỷ niệm`, `Ngủ ngoan`
  - **4 chế độ hiệu ứng**:
    - `📷 Album Polaroid` (có lazy-load & nút *"Xem thêm ảnh"* giúp trang luôn mượt)
    - `🎬 Trình Chiếu Lung Linh` (tự động chiếu qua toàn bộ ảnh + thanh thumbnail phía dưới)
    - `🃏 Lật Thẻ Kỷ Niệm` (lật 3D đọc lời chúc mặt sau từng ảnh)
    - `🎡 Vòng Quay 3D` (có nút `🔀 Đổi bộ ảnh 3D` khi có trên 8 ảnh)
  - **Lightbox phóng to** hỗ trợ bấm mũi tên Trái/Phải hoặc phím mũi tên bàn phím để xem liên tiếp.
- **🫧 Trò chơi thổi & bóp bong bóng xà phòng**: Chạm vào từng bong bóng để nghe tiếng `"bốp!"` vui tai & bung sao.
- **🧸 Hũ Lời Chúc Bình An & Quà Bí Mật** + **🌟 Cột Mốc Đầu Đời** + **🎈 Thả Bóng Bay Lời Chúc**.

---

## 📸 Cách thêm thật nhiều ảnh của bé (cực nhanh!)
1. Chép toàn bộ ảnh bé (`.jpg`, `.png`, `.webp`) vào thư mục `html/assets/images/`.
2. Chạy script có sẵn để tự sinh danh sách ảnh:
   ```bash
   python3 generate-photos.py
   ```
3. Dán đoạn `photos: [...]` vừa in ra vào file `html/config.js` (và sửa tên bé, tên chị, ngày sinh bé trong cùng file đó).

---

## 💻 Xem trước ở máy cá nhân (Local)
```bash
docker compose -f docker-compose.local.yml up -d
```
Mở trình duyệt tại `http://localhost:8081`.

---

## 🚀 Đẩy lên Git & cắm vào EC2 Gateway
```bash
# 1. Từ máy local đẩy lên repo Git mới
cd baby-site
git init && git add . && git commit -m "Initial baby-site"
git branch -M main
git remote add origin <URL_REPO_BABY_SITE>
git push -u origin main

# 2. Trên EC2 (cùng cấp thư mục với gateway/)
git clone <URL_REPO_BABY_SITE> baby-site
cd baby-site
docker compose up -d

# 3. Chuyển Gateway sang hiển thị baby-site
cd ../gateway
./use.sh baby-site:80
```
