# Thiệp cưới online

Website thiệp cưới tĩnh (HTML/CSS/JS thuần), tông giấy ngà, xanh rêu. Không cần build.

## 1. Sửa nội dung
- Toàn bộ tên, ngày giờ, địa điểm, lịch trình, tài khoản mừng cưới: sửa trong `config.js`.
- Ảnh: bỏ ảnh thật vào `images/` (jpg/png/webp), rồi sửa tên file `hero`, `groom.photo`, `bride.photo`, `album`, `qr` trong `config.js`.
- Đổi `style.css`, `app.js` hoặc `config.js` xong thì tăng số `?v=` trong `index.html`, để máy khách không dùng bản cũ.
- Nhạc nền: bỏ file mp3 vào `music/`, đặt `music: "music/ten-bai.mp3"`.
- Link mở thẳng thiệp (bỏ qua màn bìa): thêm `?open=1` vào cuối link.

## 2. Xem thử trên máy
```
python -m http.server 5173
```
Mở http://localhost:5173

## 3. Đưa lên mạng (CI/CD bằng GitHub Pages, miễn phí)
1. Tạo repo mới trên GitHub (vd `trungdung-quynhchi`).
2. Đẩy code lên nhánh `main`:
   ```
   git remote add origin https://github.com/<tai-khoan>/trungdung-quynhchi.git
   git push -u origin main
   ```
3. Trên GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Mỗi lần `git push` lên `main`, workflow `.github/workflows/deploy.yml` tự deploy.
   Link mặc định: `https://<tai-khoan>.github.io/trungdung-quynhchi/`

## 4. Gắn tên miền riêng
1. Tạo file `CNAME` ở thư mục gốc, nội dung là tên miền, vd: `thiepcuoi.namvy.vn`. Commit và push.
2. Vào trang quản lý DNS của nhà cung cấp tên miền (PA Vietnam, Mắt Bão, Tenten, Cloudflare...):
   - Tên miền con (`thiepcuoi.namvy.vn`): thêm bản ghi **CNAME** `thiepcuoi` → `<tai-khoan>.github.io`
   - Tên miền gốc (`namvy.vn`): thêm 4 bản ghi **A** → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. GitHub: **Settings → Pages → Custom domain** nhập tên miền, đợi kiểm tra DNS xong thì tick **Enforce HTTPS**.

## Xác nhận tham dự (Google Sheets)

Form trên thiệp gửi về Google Apps Script (`apps-script/rsvp.gs`), mỗi lượt là 1 dòng trong tab
"Xác nhận tham dự" của Google Sheet. Link Web App nằm ở `rsvpEndpoint` trong `config.js`.
Sửa script thì vào Apps Script > Triển khai > Quản lý tùy chọn triển khai > sửa > Phiên bản mới,
để link giữ nguyên.
