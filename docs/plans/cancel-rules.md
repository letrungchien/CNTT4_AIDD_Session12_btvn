# Plan: quy tắc từ chối khi hủy lịch

Đặc tả: `docs/specs/cancel-rules.md`. Làm theo TDD, từng task: viết test, chạy thấy đỏ, commit `test:`, viết code, chạy thấy xanh, commit `feat:`. Ở bước xanh không sửa tệp trong `tests/`.

## Giữ dữ liệu đang có

- Không đổi bảng, không thêm cột, không có bước chuyển dữ liệu: quy tắc chỉ đọc `status`, `date`, `start_time` đã có từ bản 0.1.
- Từ chối trước khi chạy `UPDATE`, nên yêu cầu bị từ chối không ghi gì.
- Vì không đổi cấu trúc, quay lại bản 0.1 vẫn dùng được cùng tệp dữ liệu.

## Task 1: Không hủy lịch đã hủy (tiêu chí 2, một phần 6)

- Sửa: `server/index.js` (nhánh `/cancel`).
- Test: `tests/cancel-already-cancelled.test.js`
  - hủy lần hai trả 409 và đúng câu báo;
  - chọn `following` từ một buổi đã hủy trả 409, các buổi sau giữ `booked`;
  - buổi phía sau đã hủy lẻ thì `following` từ buổi trước vẫn được (canh cho quy tắc không chặn quá tay; dự kiến xanh ngay).
- Kiểm: `npm test`; đỏ vì nhận 200 thay cho 409.

## Task 2: Không hủy lịch đã bắt đầu (tiêu chí 3, 4, 5)

- Tạo: `server/booking-time.js`, hàm `hasStarted({date, startTime}, now)` với `now` là `Date`, tính theo UTC+7; hàm `currentTime()` đọc giờ máy chủ, hoặc biến môi trường `BOOKING_NOW` khi test cần đặt giờ.
- Sửa: `server/index.js` (nhánh `/cancel`, sau quy tắc của Task 1).
- Test: `tests/cancel-started.test.js`, gọi qua API trên máy chủ chạy `TZ=UTC` và `BOOKING_NOW` cố định
  - hủy lịch ngày đã qua trả 409, lịch giữ `booked`;
  - đúng giờ bắt đầu theo giờ Việt Nam thì bị từ chối;
  - còn một giây mới bắt đầu thì vẫn hủy được (canh cho quy tắc không chặn quá tay; dự kiến xanh ngay);
  - `following` từ buổi đã bắt đầu trả 409, cả chuỗi giữ `booked`;
  - trường hợp vừa đã hủy vừa đã qua chuyển sang Task 3: quy tắc này chặn hủy lịch đã qua, nên muốn có lịch như vậy phải dựng sẵn từ dữ liệu cũ.
- Kiểm: `npm test`; đỏ vì nhận 200 thay cho 409. Test chỉ gọi API nên không trượt vì thiếu tệp `server/booking-time.js`.

## Task 3: Giao diện báo lý do từ chối (tiêu chí 1 đến 7 trên trình duyệt)

- Sửa: `src/MyBookingsView.jsx`, `src/styles.css` nếu cần.
- Bị từ chối thì hộp thoại hiện câu báo của máy chủ, chỉ còn nút `Đóng`, và danh sách phía sau được tải lại.
- Test: `tests/data-from-v0-1.test.js` mở máy chủ trên tệp dữ liệu có cấu trúc bản 0.1 (tiêu chí 7). Test này canh dữ liệu cũ, dự kiến xanh ngay nên không tính là vòng đỏ rồi xanh.
- `npm test` không bấm nút, nên phần giao diện kiểm bằng trình duyệt: chụp trước khi sửa và sau khi sửa, bấm đủ 7 tiêu chí, ghi vào `docs/evidence/verification.md`.

## Sau ba task

Bỏ thử từng quy tắc trong code, `npm test` phải có test trượt, khôi phục bằng `git restore`. Sau đó mới phát hành 0.2.
