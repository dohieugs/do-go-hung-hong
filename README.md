# Đồ Gỗ Hùng Hồng – Website tĩnh + Bảng "Điền Nhanh & Xuất index.html"

Website tĩnh HTML5 / CSS3 / JavaScript thuần phục vụ **Đồ Gỗ Hùng Hồng** (Làng nghề Chuyên Mỹ – Phú Xuyên – Hà Nội, MST `001179039831`, SĐT/Zalo `0936 419 168` – `0817 84 99 88`), tương thích GitHub Pages và gắn tên miền riêng, không chứa API key hay bí mật.

## A. Dành cho khách không rành công nghệ (3 bước siêu đơn giản)

1. Mở website, bấm nút **"Tự Điền Thông Tin & Thêm Ảnh/Bài Viết"**.
2. Điền thông tin cửa hàng, dán tên miền muốn dùng, bấm vào khung dán rồi nhấn **Ctrl + V** để dán ảnh (hoặc bấm **"Chọn ảnh từ máy tính"**), điền bài viết rồi bấm **"Thêm Bài Viết Ngay"**. Mọi thay đổi hiện ngay trên trang phía sau.
3. Ở Bước 4, chọn 1 trong 3 cách gửi về cho anh:
   - **Tải File `index.html` Hoàn Chỉnh**: tải tệp `index.html` đã lưu sẵn toàn bộ chữ, tên miền, bài viết và ảnh mới rồi gửi qua Zalo.
   - **Copy File HTML (dán vào Zalo / Notepad)**: sao chép toàn bộ mã HTML hoàn chỉnh (tự nhúng cả ảnh khi mở trên web) vào bộ nhớ tạm để dán vào Notepad lưu thành `index.html` hoặc gửi trực tiếp.
   - **Copy Toàn Bộ Nội Dung / Mã Đã Điền**: sao chép bản tóm tắt chữ + cấu hình `CNAME`/DNS + bài viết để dán nhanh vào tin nhắn Zalo.

Điền nhầm? Bấm **"Khôi Phục Mặc Định"** để quay về trạng thái gốc.

> **Lưu ý:** Trình duyệt chạy tĩnh nên không tự gửi ngầm tệp về máy người khác; khách bấm Tải hoặc Copy rồi gửi qua Zalo/Email. Ảnh dán vào được nén gọn tối đa `1400px`; nếu tổng dung lượng lớn hơn `6 MB`, bảng sẽ nhắc gửi ảnh gốc riêng để chép vào `assets/images/`.

## B. Cấu trúc tệp bàn giao

| Tệp / Thư mục | Vai trò |
|---|---|
| `index.html` | Tệp chạy chính (đã đóng gói CSS + JS + dữ liệu khởi tạo để vừa chạy trên web server/GitHub Pages vừa xuất file đơn lẻ). |
| `index.template.html`, `styles.css`, `script.js` | Mã nguồn giao diện, bảng màu làng nghề và logic tương tác / xuất file. |
| `data/products.json` | Dữ liệu sản phẩm, danh mục và bộ ảnh không gian trưng bày. |
| `build.py` | Tiện ích đồng bộ mã nguồn vào `index.html`: chạy `python build.py`. |
| `assets/images/` | 13 ảnh thực tế của cơ sở đã lọc sạch ảnh trùng lặp (1 ảnh Hero + 5 ảnh Không gian + 7 ảnh Sản phẩm). |

## C. Chạy thử trên máy tính

Khuyến nghị mở qua máy chủ tĩnh cục bộ (hoặc VS Code Live Server):

```bash
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`. Khi sửa `index.template.html`, `styles.css`, `script.js` hoặc `data/products.json`, chạy lại `python build.py` để cập nhật `index.html` trước khi đẩy lên GitHub.

## D. Đưa lên GitHub Pages (`dohieugs/do-go-hung-hong`)

```bash
git add .
git commit -m "Cap nhat website Do Go Hung Hong"
git push origin main
```

Trên GitHub: vào **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
Link mặc định: `https://dohieugs.github.io/do-go-hung-hong/`

## E. Gắn tên miền riêng (`CNAME`, DNS & HTTPS)

1. Khi khách dán tên miền vào Bước 1 của Bảng điền nhanh, hệ thống tự động tạo hướng dẫn riêng (nội dung tệp `CNAME` và bản ghi DNS) ngay trên màn hình, đồng thời lưu vào `<meta name="custom-domain">` và chú thích đầu tệp `index.html` xuất ra.
2. Tạo tệp tên `CNAME` (viết hoa, không có phần mở rộng) ở thư mục gốc kho GitHub, nội dung đúng 1 dòng là tên miền (ví dụ `dogohunghong.vn`).
3. Trỏ DNS tại nhà cung cấp tên miền:
   - Tên miền gốc (`@`): 4 bản ghi `A` trỏ tới `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` và `CNAME` cho `www` trỏ tới `dohieugs.github.io`.
   - Tên miền phụ (`www`): bản ghi `CNAME` trỏ tới `dohieugs.github.io`.
4. Vào **GitHub → Settings → Pages → Custom domain**, nhập tên miền và bấm **Save**.
5. Chờ DNS cập nhật (thường vài phút đến vài giờ, tối đa khoảng 24 giờ), sau đó tích bật **Enforce HTTPS**.

> Chưa tạo sẵn tệp `CNAME` trong kho vì chưa có tên miền thực tế (tạo tên miền giả sẽ làm GitHub Pages ngắt truy cập đường link mặc định).

## F. Phân loại nội dung đã hoàn tất & cần kiểm tra / bổ sung

- **Đã hoàn tất & xác thực:**
  - Thông tin thương hiệu **Đồ Gỗ Hùng Hồng**, MST `001179039831`, SĐT/Zalo `0936 419 168` – `0817 84 99 88`, Email `duagohunghong@gmail.com`, địa chỉ 2 cơ sở tại Thôn Thượng và Thôn Trung (Điểm du lịch làng nghề – OCOP xã Chuyên Mỹ).
  - Đã lọc bỏ toàn bộ ảnh chụp trùng: **Đĩa khảm Rồng** (chỉ giữ 1 ảnh sáng rõ nhất có tem Hùng Hồng, loại 2 ảnh trùng), **Đĩa bầu dục khảm ốc đỏ tích cổ trang Trung Quốc** (chỉ giữ 1 ảnh nền sáng có bóng đổ tự nhiên, loại ảnh nền đen, gọi đúng tên), **Tranh khảm trai Vinh quy bái tổ** (gọi đúng tên thực tế).
  - Ảnh Hero (`dai-dien-hung-hong.jpg`) tách riêng, không lặp lại trong Không gian trưng bày hay Bộ sưu tập.
- **Cần chủ cơ sở kiểm tra / bổ sung thêm khi có:**
  - Bổ sung ảnh thực tế cho mục **Đũa gỗ & quà tặng thủ công** (hiện để khung chờ bổ sung ảnh).
  - Xác nhận lại tên gọi thương mại chính thức tại xưởng cho 4 sản phẩm mô tả theo hình ảnh: *Tranh khảm chữ Phúc (Bách Phúc)*, *Bình phong khảm hoa hồng & chim hoa*, *Đĩa tròn khảm chim hoa*, *Ống cắm bút gỗ khảm sen*.
  - Giá bán hiện để *"Liên hệ báo giá trực tiếp tại xưởng"* (tuân thủ quy tắc không tự bịa giá).
  - Cấu hình tên miền riêng khi chủ cơ sở chốt tên miền chính thức.

## G. Sao lưu an toàn
Bản sao lưu nguyên trạng kho trước khi nâng cấp được lưu tại thư mục `../do-go-hung-hong_BACKUP_1129/`.
