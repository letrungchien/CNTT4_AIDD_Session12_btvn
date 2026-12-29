# Đưa app lên mạng

App là một máy chủ Node.js vừa trả API vừa trả giao diện đã build, dữ liệu nằm trong một tệp SQLite. Cần nơi chạy được Node.js 22.13 trở lên. GitHub Pages không dùng được vì không chạy máy chủ.

## Trước khi đưa lên

```
npm ci
npm test
npm run build
git status --short
```

Test qua hết, build không lỗi, lệnh cuối không in gì.

## Cấu hình

| Mục | Giá trị |
|---|---|
| Lệnh build | `npm ci --include=dev && npm run build` |
| Lệnh chạy | `npm start` |
| Đường kiểm sống | `/api/health`, trả `{"ok":true}` |
| `PORT` | Nơi chạy tự đặt; ở máy mặc định 5191 |
| `DB_PATH` | Nơi đặt tệp dữ liệu; bỏ trống thì là `server/data.db` |
| `BOOKING_NOW` | Chỉ dùng trong test. Không đặt trên mạng |

App không cần khóa hay mật khẩu nào.

## Đưa lên Render

1. Đăng nhập render.com bằng tài khoản của bạn.
2. Chọn New, Blueprint, chọn repo này. Render đọc `render.yaml`.
3. Kiểm lại cấu hình như bảng trên rồi xác nhận.
4. Kiểm commit đang chạy đúng là commit của tag `v0.2` (`git rev-parse v0.2^{commit}`). Nếu khác thì chọn Manual Deploy, Deploy a specific commit.

`autoDeploy: false` để commit tài liệu sau này không tự thay bản đang chạy.

## Dữ liệu

Gói miễn phí không giữ tệp: dữ liệu về mặc định mỗi khi máy chủ khởi động lại. Muốn giữ dữ liệu người dùng thì cần gói có ổ đĩa, gắn ổ vào `/var/data` và đặt `DB_PATH=/var/data/booking.db`. Chép lại tệp dữ liệu trước mỗi lần phát hành.

## Kiểm sau khi đưa lên

1. Mở `/api/health`.
2. `Lịch của tôi`: hủy `Họp nhóm tuần` (14/12/2026) phải bị từ chối.
3. Đặt một lịch tương lai, hủy được, tải lại trang vẫn `Đã hủy`.
4. Ghi địa chỉ vào đầu `README.md` và cột "Trên mạng" của `docs/evidence/verification.md`.

## Quay lại bản 0.1

Đưa lên lại commit của tag `v0.1` với cùng tệp dữ liệu. Bản 0.2 không đổi cấu trúc dữ liệu nên không cần chuyển đổi.
