# ĐỒ GỖ HÙNG HỒNG — Website Giới Thiệu & Đặt Hàng Chính Thức

> **Nghệ Thuật Đồ Gỗ Chạm & Khảm Ốc Trai Truyền Thống – Làng nghề Chuyên Mỹ, Phú Xuyên, Hà Nội**

- **Website trực tuyến (GitHub Pages):** https://dohieugs.github.io/do-go-hung-hong/
- **Kho lưu trữ mã nguồn (GitHub Repository):** https://github.com/dohieugs/do-go-hung-hong

---

## 1. Thông Tin Thương Hiệu Xác Thực

- **Tên cơ sở:** **ĐỒ GỖ HÙNG HỒNG**
- **Lĩnh vực hoạt động:** Sản xuất – Bán buôn, bán lẻ Đũa gỗ – Đồ gỗ chạm, khảm ốc, trai – Các mặt hàng quà tặng; Nhận đặt hàng theo yêu cầu.
- **Gắn kết địa phương:** Điểm du lịch làng nghề – Trung tâm thiết kế sáng tạo, giới thiệu, quảng bá và bán sản phẩm làng nghề truyền thống, sản phẩm OCOP xã Chuyên Mỹ *(UBND xã Chuyên Mỹ – HTX Nông nghiệp Phú Chuyên)*.
- **Hệ thống cơ sở:**
  - **Cơ sở 1:** Đường Nhà Văn Hóa Thôn Thượng – Chuyên Mỹ – Phú Xuyên – Hà Nội.
  - **Cơ sở 2:** Khu trưng bày sản phẩm làng nghề Chuyên Mỹ (Thôn Trung) – Phú Xuyên – Hà Nội.
- **Điện thoại / Zalo:** `0936 419 168` – `0817 84 99 88`
- **Email:** `duagohunghong@gmail.com`
- **Mã số thuế:** `001179039831`

---

## 2. Cấu Trúc Thư Mục Dự Án

```text
do-go-hung-hong/
├── index.html                        # Trang chủ hoàn chỉnh (SEO, Schema LocalBusiness, Split-Hero)
├── README.md                         # Tài liệu hướng dẫn dự án & triển khai GitHub Pages
├── css/
│   └── style.css                     # Thiết kế Mobile-First, bảng màu di sản làng nghề Việt Nam
├── js/
│   ├── data.js                       # Dữ liệu 8 sản phẩm tiêu biểu, thư viện 6 ảnh thực tế & FAQ
│   └── main.js                       # Bộ lọc, tìm kiếm tiếng Việt, Modal, Lightbox, Báo giá Zalo/Email
└── assets/
    └── images/                       # 6 ảnh thực tế nguyên bản 100% chất lượng
        ├── dai-dien-hung-hong.jpg
        ├── bien-hieu-hung-hong.jpg
        ├── diem-du-lich-lang-nghe.jpg
        ├── khong-gian-den-long.jpg
        ├── toan-canh-khu-trung-bay.jpg
        └── cong-chao-festival.jpg
```

---

## 3. Tính Năng Nổi Bật

1. **Split-Hero Tôn Vinh Hình Ảnh Thực Tế:** Hiển thị nguyên bản 100% bức ảnh người đại diện & không gian tác phẩm (`dai-dien-hung-hong.jpg`) trong khung viền vàng đồng `#C59B27` trên nền nâu gỗ trầm `#3B2314`, không phủ tối hay chèn chữ đè lên nhân vật.
2. **Bộ Sưu Tập 8 Dòng Sản Phẩm Chủ Lực:** Lọc mượt theo danh mục (*Tất cả / Nội thất / Tranh & Trang trí / Đũa gỗ & Quà tặng*), tìm kiếm từ khóa tiếng Việt có dấu & không dấu, xem Modal chi tiết và hỏi nhanh qua Zalo.
3. **Thư Viện Không Gian Trưng Bày & Lightbox:** Xem phóng to toàn màn hình 6 bức ảnh thực tế tại xưởng và Điểm du lịch làng nghề Chuyên Mỹ (hỗ trợ nút Trước/Sau và phím `ESC`, `←`, `→`).
4. **Form Tạo Yêu Cầu Báo Giá Thông Minh (Client-side):** Tự động tổng hợp yêu cầu gửi thẳng sang Zalo `0936 419 168`, gửi Email `duagohunghong@gmail.com` hoặc sao chép nhanh một chạm.
5. **Dự Phòng Lỗi Ảnh (`onerror`):** Tự động hiển thị khung SVG nghệ thuật mang nhận diện Đồ Gỗ Hùng Hồng kèm tên file nếu thiếu tài nguyên ảnh.

---

## 4. Hướng Dẫn Bật / Kiểm Tra GitHub Pages

1. Truy cập kho lưu trữ: `https://github.com/dohieugs/do-go-hung-hong`
2. Vào mục **Settings** -> chọn **Pages** ở thanh menu bên trái.
3. Tại phần **Build and deployment** -> **Source**: chọn **Deploy from a branch**.
4. Tại mục **Branch**: chọn nhánh **`main`** và thư mục **`/ (root)`**, sau đó bấm **Save**.
5. Sau khoảng 1–2 phút, website sẽ hoạt động tại địa chỉ chính thức:
   👉 **https://dohieugs.github.io/do-go-hung-hong/**
