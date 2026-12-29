# Đặt phòng họp, bản 0.2

**Bản chạy thật trên mạng:** chưa có.

**Video bản chạy bằng `npm start`:** [demo-v0.2.webm](docs/evidence/demo-v0.2.webm) và [thẻ trình duyệt thứ hai, trường hợp lịch đã bị hủy](docs/evidence/demo-v0.2-second-tab.webm).

**Lý do:** app cần nơi chạy máy chủ Node.js, và chưa có tài khoản dịch vụ như vậy được nối với repo. Cấu hình đã sẵn trong `render.yaml`, các bước ở [docs/deploy.md](docs/deploy.md).

Người làm: Lê Trung Chiến, CNTT4. Bài tập Session 12, làm bằng Claude Code (chi tiết ở nhật ký giao việc).

## Bản 0.2 có gì

App là app đặt phòng mẫu của khóa học, đã hủy được lịch từ bản 0.1. Bản 0.2 thêm quy tắc từ chối: không hủy lịch đã bắt đầu, không hủy lịch đã hủy.

| Cần xem | Ở đâu |
|---|---|
| Tiêu chí nghiệm thu | [docs/specs/cancel-rules.md](docs/specs/cancel-rules.md) |
| Plan | [docs/plans/cancel-rules.md](docs/plans/cancel-rules.md) |
| Nhật ký giao việc | [docs/delegation-log.md](docs/delegation-log.md) |
| Bảng kiểm, kết quả đỏ và xanh | [docs/evidence/verification.md](docs/evidence/verification.md) |
| Ghi chú phát hành | [CHANGELOG.md](CHANGELOG.md) |

## Chạy ở máy

Cần Node.js 22.13 trở lên.

```
npm ci
npm test
npm run build
npm start
```

Mở http://localhost:5191.
