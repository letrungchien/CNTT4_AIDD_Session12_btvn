# Nhật ký thay đổi

## 0.2 (29/12/2026)

### Người dùng thấy gì mới

- Không hủy được lịch đã bắt đầu. App báo `Không thể hủy lịch đã bắt đầu` và lịch vẫn là `Đã đặt`. Giờ tính theo giờ Việt Nam.
- Không hủy lại được lịch đã hủy, ví dụ khi đã hủy ở một thẻ trình duyệt khác. App báo `Lịch này đã được hủy trước đó`.
- Lý do bị từ chối hiện ngay trong hộp thoại, danh sách phía sau được tải lại.
- Với chuỗi lặp: buổi đang chọn đã bắt đầu thì không buổi nào bị hủy. Muốn hủy các buổi sắp tới thì chọn từ buổi kế tiếp.

### Cho người gọi API

- `PATCH /api/bookings/:id/cancel` trả 409 kèm `error` trong hai trường hợp trên. Bản 0.1 trả 200.

### Dữ liệu

- Không đổi cấu trúc dữ liệu. Lịch tạo từ bản 0.1 dùng được ngay, quay lại bản 0.1 cũng không cần chuyển đổi.

### Còn hạn chế

- Ngày điền sẵn ở `Đặt phòng` (16/12/2026) và `Phòng họp` (14/12/2026) đã qua, có từ bản 0.1. Đặt nhầm vào ngày đã qua thì không hủy được nữa, nên cần kiểm ngày trước khi đặt.

## 0.1

- Đặt phòng một buổi hoặc lặp hằng tuần, xem phòng theo ngày, xem và hủy lịch của tôi. Đây là app đặt phòng mẫu của khóa học.
