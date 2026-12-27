# Giải thích code — để trả lời mentor (Nhóm 6)

Mỗi người đọc kỹ phần của mình, mentor hỏi tới đâu chỉ đúng file đó.

## Luồng admin đăng bài (Long)

Chủ trọ không có tài khoản và không tự đăng tin. Chủ trọ ký hợp đồng
kiểm chứng với admin ngoài web, admin nhận thông tin phòng rồi đăng
bài bằng trang nội bộ riêng `admin/dang-bai.html`, không liên kết từ web công khai (giống web trường: admin up bài từ hệ thống riêng).


1. `admin/dang-bai.js`: bấm Gửi → kiểm tra số điện thoại 10 số bắt đầu
   bằng 0, bắt buộc có ít nhất 1 ảnh (tối đa 6 ảnh, mỗi ảnh dưới 300KB,
   đọc ảnh bằng `FileReader` thành chuỗi base64).
2. Tạo object phòng với `id: "p_" + Date.now()`, trạng thái `DaDuyet` (admin đã kiểm chứng qua hợp đồng),
   rồi `localStorage.setItem("phong", ...)` và chuyển sang
   `../quipage/danh-sach.html`.
3. `quipage/danh-sach.js` hàm `vePhongMoiDang()`: đọc khóa `phong`,
   lấy phòng có id bắt đầu bằng `p_`, vẽ card lên đầu danh sách.
   Tên phòng gán bằng `textContent` nên người dùng không chèn HTML được.
4. Bấm card → `longpage/noi-dung-phong.html?id=p_...`,
   `longpage/script.js` đọc `id` trên URL, tìm phòng trong `localStorage`
   và điền tên / giá / địa chỉ / phí / số chủ nhà vào trang chi tiết.

## Trang chủ + danh sách (Quí)

- Card phòng mẫu viết trong HTML, thông tin lọc nằm ở thuộc tính
  `data-price`, `data-distance`, `data-score`, `data-ward`, `data-area`.
- `quipage/script.js`: tab lọc và form tìm kiếm chỉ ẩn/hiện card theo
  các `data-*` đó. `quipage/data.js` là dữ liệu phòng mẫu dùng chung,
  trang chi tiết đọc từ đây khi id là số.
- `quipage/danh-sach.js`: pill lọc theo phường, ô select sắp xếp theo
  giá / khoảng cách, nút tim lưu vào khóa `yeuThich`.
- `quipage/user.js`: đăng ký kiểm tra số điện thoại + mật khẩu, lưu
  tài khoản vào khóa `ongTroAccounts`; đăng nhập phải khớp số điện
  thoại, mật khẩu và loại tài khoản.

## Chi tiết phòng (Long)

- `longpage/script.js`: đổi ảnh thumbnail, nút xem số chủ nhà có
  `confirm` cảnh báo không cọc trước, form nhận xét lưu khóa `reviews`,
  form đặt lịch lưu khóa `booking`.
- Cuối file là hàm `hienPhongDuocChon()`: lấy `id` từ URL, phòng mẫu
  tra trong `rooms` (data.js), phòng đăng thật tra trong `localStorage`.

## Yêu thích (Đạt)

- `datpage/yeu-thich.js`: đọc `yeuThich` + `phong`, vẽ lại card phòng
  đã lưu, bấm tim để bỏ lưu.

## Giới hạn đã biết (nói thẳng với mentor)

- Chưa có backend: dữ liệu ở `localStorage`, đổi máy là mất.
- Đã bỏ hẳn thang điểm và nhãn dán tin cậy: độ tin cậy dựa trên hợp
  đồng kiểm chứng giữa chủ trọ và admin, không hiển thị nhãn trên web.
- Trang Admin đăng bài chưa có đăng nhập riêng cho admin; bản thật cần
  khóa trang này chỉ cho tài khoản admin.
