# Ong Trọ

Ong Trọ là web tìm phòng trọ cho sinh viên IUH ở Gò Vấp. Web giúp sinh viên tìm phòng gần trường, xem giá và phí rõ ràng trước khi liên hệ, tránh tin đăng sai giá, ảnh không đúng phòng và lừa đặt cọc.

Sinh viên mới lên Gò Vấp thường tìm phòng qua Facebook hoặc người quen giới thiệu. Cách này nhanh nhưng khó biết tin nào thật, giá có đúng không, phí điện nước wifi tính thế nào. Ong Trọ gom phòng trọ quanh IUH vào một chỗ, mỗi phòng có giá, phí, diện tích, địa chỉ và khoảng cách tới trường để sinh viên so sánh trước khi đi xem phòng thật.

## Chức năng

- Tìm phòng theo tên, phường, địa chỉ, mức giá, diện tích
- Lọc phòng theo tab Phòng trọ, Gần IUH, Dưới 3 triệu
- Lọc danh sách theo phường, sắp xếp theo giá và khoảng cách tới IUH
- Xem danh sách phòng và chi tiết từng phòng
- Xem giá thuê, phí điện, nước, wifi, diện tích, khoảng cách tới IUH, tổng chi phí mỗi tháng, vị trí trên bản đồ
- Lưu phòng yêu thích bằng nút tim, bỏ lưu khi không cần nữa
- Đăng ký, đăng nhập bằng số điện thoại
- Xem số chủ nhà, nhận xét phòng, đặt lịch xem phòng
- Báo tin giả, báo cáo gửi về trang admin
- Admin đăng, sửa, xóa bài qua trang nội bộ `admin/dang-bai.html`
- Đọc hướng dẫn chống lừa cọc trước khi đặt cọc

## Trang chính

Trang chủ có thanh tìm kiếm, tab phân loại và phòng nổi bật gần IUH. Trang danh sách dùng để lọc phòng theo phường và giá. Trang chi tiết hiện đầy đủ thông tin một phòng. Trang yêu thích giữ lại phòng đã lưu. Trang chống lừa cọc nhắc sinh viên xem phòng thật, kiểm tra hợp đồng rồi mới đặt cọc. Trang admin dùng để đăng bài và xem báo cáo tin giả, lịch đặt xem phòng.

## Phân công

- Quí: trang chủ, danh sách phòng, đăng ký, đăng nhập (`quipage/`)
- Long: trang chi tiết phòng (`longpage/`), trang admin đăng bài (`admin/`)
- Đạt: trang yêu thích, chống lừa cọc (`datpage/`)

## Công nghệ

HTML, CSS, JavaScript. Dữ liệu tài khoản, tin đăng và phòng yêu thích lưu bằng localStorage.
