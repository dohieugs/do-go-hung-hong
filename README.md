# Đồ Gỗ Hùng Hồng – Website tĩnh + Bảng "Điền Nhanh & Xuất index.html"

Website HTML/CSS/JS thuần, chạy trên GitHub Pages, không cần máy chủ, không chứa API key.

## A. Dành cho khách không rành công nghệ (3 bước)

1. Mở website, bấm nút **"Tự Điền Thông Tin & Thêm Ảnh/Bài Viết"**.
2. Điền chữ, dán tên miền, bấm vào ô ảnh rồi nhấn **Ctrl + V** để dán ảnh (hoặc bấm "Chọn ảnh từ máy tính"), viết bài rồi bấm **"Thêm Bài Viết Ngay"**. Trang phía sau đổi ngay.
3. Bấm **"Tải File index.html Hoàn Chỉnh"** rồi gửi file đó cho anh qua Zalo. (Hoặc bấm **"Copy Toàn Bộ Nội Dung"** rồi dán vào tin nhắn. Ảnh chỉ nằm trong file tải về.)

Điền sai? Bấm **"Khôi Phục Mặc Định"**.

> Trình duyệt không tự gửi file đi. Khách phải tự gửi file `index.html` đã tải.
> Ảnh dán vào được nén về tối đa 1400px. Nếu file quá nặng (>6 MB) bảng sẽ nhắc; khi đó hãy gửi ảnh gốc riêng để chép vào `assets/images/`.

## B. Cấu trúc tệp

| Tệp | Vai trò |
|---|---|
| `index.html` | **Bản chạy được**, đã ghép sẵn CSS + JS + dữ liệu (1 tệp độc lập). Đây là tệp được xuất ra. |
| `index.template.html`, `styles.css`, `script.js`, `data/products.json` | Mã nguồn để chỉnh sửa. |
| `build.py` | Ghép nguồn thành `index.html`: `python build.py` |
| `assets/images/` | Ảnh thật đã lọc trùng. Dùng đường dẫn `./assets/images/...` |

Sau mỗi lần sửa nguồn, chạy `python build.py` rồi commit `index.html`.

## C. Chạy thử trên máy

```
python -m http.server 8000
```
rồi mở http://localhost:8000 (hoặc dùng VS Code Live Server). Bấm đúp mở thẳng `index.html` cũng chạy được.

## D. Đưa lên GitHub `dohieugs/do-go-hung-hong`

```
git add .
git commit -m "Cap nhat website Do Go Hung Hong + bang dien nhanh"
git push origin main
```
Vào **Settings → Pages → Deploy from a branch → main / (root)**.

## E. Gắn tên miền riêng

1. Khi khách dán tên miền vào Bước 1, bảng tự hiện hướng dẫn riêng (nội dung `CNAME` và DNS), cũng có trong nút Copy. Tên miền cũng được ghi vào `<meta name="custom-domain">` và chú thích đầu file `index.html` xuất ra.
2. Tạo tệp `CNAME` (viết hoa, không đuôi) ở thư mục gốc kho, 1 dòng: `tenmien.vn`.
3. DNS tại nơi mua tên miền:
   - Tên miền gốc: 4 bản ghi `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; thêm `CNAME www → dohieugs.github.io`.
   - Chỉ dùng `www`: `CNAME www → dohieugs.github.io`.
4. GitHub → Settings → Pages → Custom domain → nhập tên miền → Save.
5. Chờ DNS cập nhật (vài phút đến khoảng 24 giờ), rồi tích **Enforce HTTPS**.

> Chưa tạo sẵn tệp `CNAME` vì chưa có tên miền thật. Tạo sai sẽ làm hỏng trang.

## F. Tình trạng nội dung

**Đã sẵn sàng:** giao diện, menu, lọc/tìm kiếm, lightbox, form Zalo/Email/sao chép, bảng điền nhanh, xuất/copy/khôi phục, 6 ảnh thật (biển hiệu, cổng chào, bảng Điểm du lịch, đèn lồng, toàn cảnh; ảnh đại diện dùng cho Hero và không lặp ở gallery) + 1 ảnh vật phẩm có nắp.

**Ảnh lấy từ máy (Desktop\Kho chứa website\web hong hùng):** Tranh khảm trai Vinh quy bái tổ; Đĩa khảm Rồng (giữ 1 trong 3 ảnh trùng); Đĩa bầu dục khảm ốc đỏ tích cổ trang Trung Quốc (giữ ảnh nền sáng, bỏ ảnh nền đen); thêm tranh chữ Phúc, bình phong hoa chim, đĩa tròn chim hoa, ống cắm bút sen (4 tên này đặt theo hình, cần chủ cơ sở xác nhận).

**Cần bổ sung:**
- Ảnh **đũa gỗ & quà tặng** (đang hiện khung "Cần bổ sung ảnh"): chép vào `assets/images/`, sửa `"image": null` trong `data/products.json`, chạy `python build.py`.
- Ảnh `vat-pham-co-nap-nen-do.jpg` (từ `IMG_4309.jpg`): tên chính thức, chất liệu cần chủ cơ sở xác nhận.
- Giá bán: đang để "Liên hệ báo giá trực tiếp tại xưởng" (không bịa giá).
- Tên miền, `CNAME`, DNS: chờ có tên miền thật.

## G. Bản sao lưu
Bản gốc của kho trước khi sửa nằm ở `do-go-hung-hong_BACKUP_1129/` (cạnh thư mục này, không đưa lên GitHub). Các tệp cũ `css/style.css`, `js/*.js` đã được thay bằng bộ tệp mới.
