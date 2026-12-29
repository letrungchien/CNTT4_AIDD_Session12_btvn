# Bảng kiểm bản 0.2

Link chạy: chưa có bản trên mạng, xem lý do ở đầu `README.md`. Video chạy bằng `npm start`: `demo-v0.2.webm`, `demo-v0.2-second-tab.webm`.

Commit gắn tag v0.2: xem bằng `git rev-parse v0.2^{commit}`.

## Đỏ rồi xanh

| Task | Test trượt lúc đỏ (tên, lý do) | Kết quả lúc xanh | `git diff` tệp test trống? |
|---|---|---|---|
| 1 | `hủy lịch đã hủy bị từ chối và nói rõ lý do`; `hủy các buổi còn lại từ một buổi đã hủy bị từ chối, buổi sau giữ nguyên`. Cả hai nhận 200 thay cho 409 (`red-1.txt`: 11 test, 2 trượt) | `green-1.txt`: 11 test, 0 trượt | Trống |
| 2 | `hủy lịch của ngày đã qua bị từ chối, lịch vẫn Đã đặt`; `đúng giờ bắt đầu theo giờ Việt Nam thì bị từ chối`; `hủy các buổi còn lại từ buổi đã bắt đầu bị từ chối, cả chuỗi giữ nguyên`. Cả ba nhận 200 thay cho 409 (`red-2.txt`: 15 test, 3 trượt) | `green-2.txt`: 15 test, 0 trượt | Trống |

Kiểm lại được: `git diff 973da0d 26d1c34 -- tests` và `git diff 9836062 1e870a9 -- tests` đều không in gì.

## Thử bỏ quy tắc

Kết quả đầy đủ, gồm cả bốn lần làm hỏng khác, ở `rule-removal.txt`.

| Quy tắc tạm bỏ | Test nào trượt | Đã khôi phục? |
|---|---|---|
| Không hủy lịch đã hủy | 3 test: hai test của Task 1 và `quy tắc hủy áp dụng đúng cho lịch tạo từ bản 0.1` | Rồi, `git restore server` |
| Không hủy lịch đã bắt đầu | 4 test: ba test đỏ của Task 2 và `quy tắc hủy áp dụng đúng cho lịch tạo từ bản 0.1` | Rồi, `git restore server` |

## Thử trên trình duyệt

Script bấm nút thật trên Microsoft Edge, máy chủ chạy bằng `npm start`, ngày 29/12/2026.

| Tiêu chí | Ở máy | Trên mạng |
|---|---|---|
| 1. Hủy lịch tương lai | Đạt: thẻ thành `Đã hủy`, mất nút, tải lại vẫn vậy, `Phòng họp` trống lại khung giờ | Chưa có |
| 2. Hủy lịch đã bị hủy ở thẻ trình duyệt khác | Đạt: `ui-refusal-already-cancelled.png` | Chưa có |
| 3. Hủy lịch đã qua | Đạt: `ui-refusal-started.png`, tải lại vẫn `Đã đặt` | Chưa có |
| 4. Mốc đúng giờ bắt đầu | Không bấm trên trình duyệt vì phải canh đúng giây. Kiểm bằng hai test API ở 09:00:00 và 08:59:59 giờ Việt Nam, máy chủ chạy giờ UTC | Chưa có |
| 5. Hủy các buổi còn lại từ buổi đã qua | Đạt: cả 3 buổi giữ `Đã đặt` | Chưa có |
| 6. Hủy các buổi còn lại khi buổi sau đã hủy lẻ | Đạt: `Đã đặt`, `Đã hủy`, `Đã hủy` | Chưa có |
| 7. Dữ liệu bản 0.1 | Đạt: `ui-data-from-v0-1.png` | Chưa có |

Trước khi sửa giao diện: `ui-refusal-before.png`, lý do từ chối bị hộp thoại che. Màn hình 375px: `ui-refusal-mobile.png`, không tràn ngang.

## Dữ liệu từ bản 0.1

Tạo dữ liệu bằng chính máy chủ của tag `v0.1`: 3 lịch mẫu, 1 lịch tương lai, 1 lịch đã hủy, 1 chuỗi 3 buổi. Mở cùng tệp đó bằng bản 0.2: đủ lịch, đúng trạng thái, hủy và đặt lại được. Mọi bước bấm ở trên làm trên tệp này.

## Cách quay lại bản 0.1

Chạy lại commit của tag `v0.1` với cùng tệp dữ liệu, không cần chuyển đổi. Đã thử: mã bản 0.1 mở tệp dữ liệu đã dùng với bản 0.2, đọc đủ 9 lịch và đúng trạng thái (kiểm qua API).
