# Cùng Bé Khám Phá 2.1 (Cloudflare Pages + D1 Edition)

Ứng dụng web tĩnh kèm **Cloudflare Pages Functions & D1 Database** gợi ý trò chơi tương tác cho ba mẹ và bé từ **1–36 tháng tuổi** và **4–10 tuổi**.

## Tính năng mới ở bản 2.1

- **Bộ chọn tuổi dạng Mở rộng / Thu gọn (Expand / Minimize)**: Mặc định thu gọn thành thanh tóm tắt gọn gàng để hiển thị ngay 3 trò chơi hôm nay; chạm **▾ Đổi tuổi / Ngày sinh** khi cần mở ra.
- **Tự động tính tuổi bé theo ngày sinh**: Nhập ngày sinh một lần, mỗi lần mở app tự tính chính xác tháng tuổi (1–36m) hoặc năm tuổi (4–10t) và tự đề xuất bộ 3 trò chơi phù hợp.
- **Đồng bộ Cloudflare D1 Database (`/api/sync`)**: Dùng chung **Mã gia đình** giữa điện thoại ba và mẹ để đồng bộ hồ sơ bé, ngày sinh, lịch sử trò đã chơi (chống lặp lại), yêu thích và nhật ký. Có sẵn dự phòng `localStorage` và Xuất/Nhập JSON.
- **Kho 320 trò chơi không trùng lặp**: Mọi tháng 1–36 có tối thiểu 20 trò, mọi năm 4–10 có tối thiểu 28 trò.

## Cấu trúc thư mục

```text
games-for-kids/
├── index.html
├── css/styles.css
├── js/
│   ├── data/
│   │   └── games-part-01.js .. games-part-08.js   # 320 trò chơi độc lập (8 mô-đun)
│   └── app.js                                     # Logic tự tính tuổi, chống lặp & đồng bộ D1
├── functions/
│   └── api/
│       ├── sync.js          # GET & POST /api/sync kết nối Cloudflare D1
│       └── health.js        # GET /api/health kiểm tra binding DB
├── schema.sql               # Lược đồ bảng D1 (families, children, played_games, journal_entries)
├── wrangler.toml            # Cấu hình Cloudflare Pages & D1 binding "DB"
└── README.md
```

## Hướng dẫn triển khai Cloudflare Pages + D1 (3 phút)

1. **Tạo cơ sở dữ liệu D1 và nạp bảng**:
   ```bash
   npx wrangler d1 create games-for-kids-db
   # Dán database_id nhận được vào wrangler.toml
   npx wrangler d1 execute games-for-kids-db --remote --file=schema.sql
   ```
2. **Kết nối Cloudflare Pages (Native Git Auto-Deploy)**:
   - Vào **Cloudflare Dashboard → Compute (Workers & Pages) → Create → Pages (Get started) → Import an existing Git repository**.
   - Chọn repo `farofiera/games-for-kids`, đặt **Project name** là `melody-kid-games`, **Production branch**: `main`, **Build command**: `npm run build`, **Build output directory**: `dist`.
   - Binding D1 `DB` (`games-for-kids-db`) đã được khai báo sẵn trong `wrangler.toml`; mỗi lần `git push` lên `main`, Cloudflare Pages tự động build và deploy lên `https://melody-kid-games.pages.dev`.
   - Mở web, bấm nút **☁️ Cloudflare D1** ở góc trên, nhập **Mã gia đình** và bấm **Lưu & Đẩy lên D1**.
