# Nhật ký giao việc: bản 0.2

Ghi chú trung thực: người học (Lê Trung Chiến) giao trọn bài này cho Claude Code (Opus 5.6) bằng một lời giao. Claude Code tự chia thành các bước dưới đây, tự viết test, viết code, chạy lệnh, bấm trình duyệt bằng script và ghi nhật ký. Vì vậy cột "Kiểm bằng cách" là việc Claude Code đã chạy, chưa phải lần soát của người học.

Lời giao nguyên văn của người học: toàn văn đề bài, link repo, kèm "hoàn thành bài tập và commit push lên link git tương ứng".

| Task | Lời giao (tóm tắt) | Agent làm gì | Kiểm bằng cách | Chỗ làm lệch và cách xử lý | Commit |
|---|---|---|---|---|---|
| Chọn app | Dùng bản 0.1 đã có, không có thì dùng app mẫu | Tìm trên máy không thấy repo bản 0.1, chép app mẫu và gắn tag `v0.1` | `npm test` 8/8, build qua; gọi thử API: hủy lịch đã qua và hủy hai lần đều được nhận 200 | Không | `1ea4d16` |
| Tiêu chí và plan | Viết tiêu chí, chia 2 đến 4 task, chưa viết code | `docs/specs/cancel-rules.md` 7 tiêu chí (4 bị từ chối), plan 3 task | Đọc lại plan theo `AGENTS.md` và đề trước khi commit | Bản nháp plan bắt phải có sẵn `booking-time.js` với hàm rỗng ở bước đỏ, tức là có code trong commit test. Sửa: test gọi qua API, đặt giờ máy chủ bằng `BOOKING_NOW` | `d1544e6` |
| 1, đỏ | Chỉ viết test không hủy lại lịch đã hủy | 3 test mới | 2 test trượt vì `200 !== 409`, không phải lỗi cú pháp hay đường dẫn | Test thứ ba xanh ngay, xem mục dưới | `973da0d` |
| 1, xanh | Viết code cho test qua, không sửa test | Thêm một lần kiểm trạng thái trước khi `UPDATE` | 11/11; `git diff 973da0d -- tests` trống | Không | `26d1c34` |
| 2, đỏ | Chỉ viết test không hủy lịch đã bắt đầu, có mốc đúng giờ và múi giờ | 4 test mới, máy chủ test chạy `TZ=UTC` | 3 test trượt vì `200 !== 409` | Plan định viết ở đây test "vừa đã hủy vừa đã qua", nhưng quy tắc mới chặn việc tạo ra lịch như vậy. Chuyển sang Task 3, dựng từ dữ liệu cũ, và sửa plan | `9836062` |
| 2, xanh | Viết code cho test qua, không sửa test | `server/booking-time.js`, tính theo UTC+7 | 15/15; `git diff 9836062 -- tests` trống | Không | `1e870a9` |
| 3, dữ liệu cũ | Test mở tệp dữ liệu cấu trúc bản 0.1 | 2 test mới | 17/17 | Xanh ngay, đúng dự kiến trong plan, không tính là vòng đỏ rồi xanh | `6effd23` |
| 3, giao diện | Báo lý do từ chối trên giao diện | Hộp thoại hiện lý do và nút `Đóng` | Bấm trên Edge trước và sau khi sửa | 17 test đều xanh nhưng giao diện sai: câu từ chối nằm khuất sau hộp thoại (`ui-refusal-before.png`). Chỉ thấy khi bấm trên trình duyệt | `1ee75d0` |
| Thử bỏ quy tắc | Bỏ từng quy tắc trong code, không commit | 6 lần làm hỏng | Lần nào cũng có test trượt, `git restore server` sau mỗi lần | Không | Không commit |

## Test xanh ngay khi chưa có code

| Test | Vì sao xanh ngay | Đã chứng minh nó bắt được lỗi chưa |
|---|---|---|
| buổi phía sau đã hủy lẻ không cản việc hủy các buổi còn lại | Bản 0.1 đã làm đúng; test canh để quy tắc mới không chặn quá tay | Rồi: làm hỏng câu lấy danh sách buổi thì test trượt |
| còn một giây mới bắt đầu thì vẫn hủy được | Bản 0.1 cho hủy mọi lịch | Rồi: chặn cả ngày thay vì chặn từ giờ bắt đầu thì test trượt |
| quy tắc hủy áp dụng đúng cho lịch tạo từ bản 0.1 | Viết sau khi đã có hai quy tắc | Rồi: bỏ quy tắc nào test cũng trượt |
| mở dữ liệu bản 0.1: đủ lịch cũ, đúng trạng thái cũ | Bản 0.2 không đổi cấu trúc dữ liệu | Chưa làm hỏng thử. Test này để dành cho lần đổi cấu trúc sau |

## Chỗ lệch khác

- Dữ liệu thử tạo bằng `curl` trên Windows bị hỏng dấu tiếng Việt. Thấy khi đọc lại danh sách lịch, đã tạo lại bằng Node.
- Script bấm trình duyệt chọn sai ô `Phòng` ở bước đặt lại lịch nên dừng giữa chừng. Lỗi của script, đã sửa và chạy lại từ đầu.

## Test còn chưa canh

- Giao diện: `npm test` không bấm nút, phần này mới chỉ được kiểm bằng script trình duyệt, script không nằm trong repo.
- Hai người đặt hoặc hủy cùng một lúc.
