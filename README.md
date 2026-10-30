# Cùng Bé Khám Phá — Full Ultra-HD Package (75 Trò Chơi • Ảnh Gốc 1200x896 & Bản Nâng Cấp 2K 1600x1194)

## Cấu trúc thư mục
1. `assets/images/` (76 ảnh 2K `1600×1194` & `1920×1433`): Đã nâng độ phân giải bằng thuật toán nội suy Lanczos4 kết hợp lọc khử nhiễu bảo toàn cạnh (Bilateral Filter) và tăng nét viền (UnsharpMask, chuẩn màu 4:4:4 `subsampling=0`). Được liên kết trực tiếp với `index.html`.
2. `assets/images_original_1200x896/` (76 ảnh nguyên bản `1200×896`): Bản gốc 100% nguyên bản chưa qua bất kỳ bước nén lại nào (`shutil.copy2`).
3. `index.html` + `css/styles.css` + `js/app.js`: Ứng dụng web tách mô-đun sử dụng bộ ảnh 2K sắc nét trong `assets/images/`.
4. `tro-choi-cung-be-75-games-ultra-hd-standalone.html`: File HTML độc lập All-in-One nhúng trực tiếp toàn bộ 76 ảnh độ phân giải cao `1200×896` & `1600×1194`.
