# Đặc tả: quy tắc từ chối khi hủy lịch (`cancel-rules`)

## 1. Vấn đề

Bản 0.1 đã hủy được lịch, nhưng nhận mọi yêu cầu hủy. Đã thử trên bản 0.1 ngày 29/12/2026:

- Hủy `Họp nhóm tuần` (14/12/2026, đã qua) trả 200 và lịch thành `Đã hủy`: lịch sử phòng đã dùng bị ghi sai.
- Hủy lại đúng lịch đó vẫn trả 200, `cancelledIds` rỗng: người bấm sau tưởng chính mình vừa hủy.

App đang dùng là app đặt phòng mẫu của khóa học, đã có sẵn tính năng hủy. Vì vậy tính năng của bản 0.2 là thêm quy tắc từ chối, đúng như đề ghi cho app mẫu.

## 2. Quy tắc

1. Lịch đã hủy thì không hủy lại: 409, `Lịch này đã được hủy trước đó`.
2. Lịch đã bắt đầu thì không hủy: 409, `Không thể hủy lịch đã bắt đầu`. Đã bắt đầu nghĩa là giờ hiện tại bằng hoặc sau giờ bắt đầu.
3. Lịch vừa đã hủy vừa đã bắt đầu thì báo theo quy tắc 1.
4. Giờ của lịch là giờ Việt Nam (UTC+7), dù máy chủ chạy ở múi giờ nào.
5. Với chuỗi lặp, buổi đang chọn quyết định: buổi đó bị từ chối thì không buổi nào trong chuỗi đổi trạng thái.
6. Bị từ chối thì dữ liệu giữ nguyên.

## 3. Tiêu chí nghiệm thu

| # | Loại | Làm gì | Thấy gì |
|---|---|---|---|
| 1 | Được hủy | `Lịch của tôi`, bấm `Hủy lịch` ở lịch ngày 05/01/2099 09:00–10:00, rồi bấm `Xác nhận hủy` | Thẻ thành `Đã hủy`, mất nút `Hủy lịch`; tải lại trang vẫn vậy; `Phòng họp` ngày 05/01/2099 không còn khung 09:00–10:00 |
| 2 | Từ chối | Mở `Lịch của tôi` ở hai thẻ trình duyệt. Thẻ A hủy một lịch. Thẻ B (chưa tải lại) bấm hủy đúng lịch đó | Thẻ B báo `Lịch này đã được hủy trước đó`; đóng hộp thoại thì thẻ lịch hiện `Đã hủy`. API trả 409 |
| 3 | Từ chối | Bấm `Hủy lịch` ở `Họp nhóm tuần` (14/12/2026 09:00–10:00), bấm `Xác nhận hủy` | Báo `Không thể hủy lịch đã bắt đầu`; tải lại trang vẫn `Đã đặt`. API trả 409 |
| 4 | Từ chối | Lịch bắt đầu 09:00 ngày 30/12/2026, giờ Việt Nam là đúng 09:00:00 | Bị từ chối; lúc 08:59:59 thì vẫn hủy được, kể cả khi máy chủ chạy giờ UTC |
| 5 | Từ chối | Chuỗi 3 buổi có buổi 1 đã qua: bấm `Hủy lịch` ở buổi 1, chọn `Hủy các buổi còn lại` | Báo `Không thể hủy lịch đã bắt đầu`; cả 3 buổi giữ `Đã đặt` |
| 6 | Được hủy | Vẫn chuỗi đó: hủy lẻ buổi 3, rồi ở buổi 2 chọn `Hủy các buổi còn lại` | Buổi 2 thành `Đã hủy`, buổi 3 vẫn `Đã hủy`, buổi 1 vẫn `Đã đặt`, không báo lỗi |
| 7 | Dữ liệu cũ | Chạy bản 0.2 trên tệp dữ liệu do bản 0.1 tạo | Đủ các lịch cũ, đúng trạng thái cũ; lịch tương lai hủy được, lịch đã qua bị từ chối |

## 4. Ngoài phạm vi

- Không bỏ hủy (khôi phục lịch đã hủy), không đổi giờ lịch.
- Không chặn đặt lịch vào ngày đã qua. Đây là hành vi có từ bản 0.1.
- Không ẩn nút `Hủy lịch` ở lịch đã bắt đầu: đồng hồ của trình duyệt có thể sai, nên máy chủ là nơi quyết định.
