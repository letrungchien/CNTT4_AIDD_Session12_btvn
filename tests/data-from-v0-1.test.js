// Tệp dữ liệu dựng theo đúng cấu trúc bảng của bản 0.1, rồi mở bằng máy chủ hiện tại.
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

const V0_1_BOOKINGS = [
  [1, 'Đã qua, còn đặt', '2026-12-14', 'booked'],
  [2, 'Đã qua, đã hủy', '2026-12-15', 'cancelled'],
  [3, 'Sắp tới', '2099-01-05', 'booked'],
];

let app;
let dataDir;
before(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'booking-v0-1-'));
  const dbPath = join(dataDir, 'data.db');
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE rooms (id INTEGER PRIMARY KEY, name TEXT NOT NULL, capacity INTEGER NOT NULL);
    CREATE TABLE bookings (
      id INTEGER PRIMARY KEY, room_id INTEGER NOT NULL REFERENCES rooms(id), owner TEXT NOT NULL,
      title TEXT NOT NULL, date TEXT NOT NULL, start_time TEXT NOT NULL, end_time TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'booked', series_id TEXT
    );
    INSERT INTO rooms (id, name, capacity) VALUES (1, 'Phòng Sen', 6);
  `);
  const insert = db.prepare(
    "INSERT INTO bookings (id, room_id, owner, title, date, start_time, end_time, status) VALUES (?, 1, 'Nam', ?, ?, '09:00', '10:00', ?)",
  );
  V0_1_BOOKINGS.forEach((row) => insert.run(...row));
  db.close();
  app = await startTestServer({DB_PATH: dbPath, BOOKING_NOW: '2026-12-29T05:00:00Z'});
});
after(async () => {
  await app.stop();
  rmSync(dataDir, {recursive: true, force: true});
});

const cancel = (id) => app.api(`/api/bookings/${id}/cancel`, 'PATCH', {scope: 'single'});

test('mở dữ liệu bản 0.1: đủ lịch cũ, đúng trạng thái cũ', async () => {
  const rows = (await app.listBookings()).map((item) => [item.id, item.title, item.date, item.status]);
  assert.deepEqual(rows, V0_1_BOOKINGS);
});

test('quy tắc hủy áp dụng đúng cho lịch tạo từ bản 0.1', async () => {
  const started = await cancel(1);
  assert.equal(started.status, 409);
  assert.equal(started.body.error, 'Không thể hủy lịch đã bắt đầu');

  // Vừa đã hủy vừa đã qua thì báo lý do đã hủy.
  const cancelled = await cancel(2);
  assert.equal(cancelled.status, 409);
  assert.equal(cancelled.body.error, 'Lịch này đã được hủy trước đó');

  assert.equal((await cancel(3)).status, 200);
  const statuses = (await app.listBookings()).map((item) => item.status);
  assert.deepEqual(statuses, ['booked', 'cancelled', 'cancelled']);
});
