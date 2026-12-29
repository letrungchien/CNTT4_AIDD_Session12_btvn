import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

const ALREADY_STARTED = 'Không thể hủy lịch đã bắt đầu';

// 02:00 giờ UTC là đúng 09:00 giờ Việt Nam. Máy chủ chạy TZ=UTC như trên mạng.
let app;
before(async () => { app = await startTestServer({TZ: 'UTC', BOOKING_NOW: '2026-12-30T02:00:00Z'}); });
after(async () => { await app.stop(); });

const cancel = (server, id, scope = 'single') => server.api(`/api/bookings/${id}/cancel`, 'PATCH', {scope});
const findByTitle = async (server, title) => (await server.listBookings()).filter((item) => item.title === title);

test('hủy lịch của ngày đã qua bị từ chối, lịch vẫn Đã đặt', async () => {
  await app.book({date: '2026-12-29', title: 'Lịch hôm qua'});
  const [booking] = await findByTitle(app, 'Lịch hôm qua');

  const response = await cancel(app, booking.id);
  assert.equal(response.status, 409);
  assert.equal(response.body.error, ALREADY_STARTED);
  assert.equal((await findByTitle(app, 'Lịch hôm qua'))[0].status, 'booked');
});

test('đúng giờ bắt đầu theo giờ Việt Nam thì bị từ chối', async () => {
  await app.book({date: '2026-12-30', startTime: '09:00', endTime: '10:00', title: 'Bắt đầu lúc 09:00'});
  const [booking] = await findByTitle(app, 'Bắt đầu lúc 09:00');

  const response = await cancel(app, booking.id);
  assert.equal(response.status, 409);
  assert.equal(response.body.error, ALREADY_STARTED);
});

test('còn một giây mới bắt đầu thì vẫn hủy được', async () => {
  const earlier = await startTestServer({TZ: 'UTC', BOOKING_NOW: '2026-12-30T01:59:59Z'});
  try {
    await earlier.book({date: '2026-12-30', startTime: '09:00', endTime: '10:00', title: 'Sắp bắt đầu'});
    const [booking] = await findByTitle(earlier, 'Sắp bắt đầu');
    assert.equal((await cancel(earlier, booking.id)).status, 200);
    assert.equal((await findByTitle(earlier, 'Sắp bắt đầu'))[0].status, 'cancelled');
  } finally {
    await earlier.stop();
  }
});

test('hủy các buổi còn lại từ buổi đã bắt đầu bị từ chối, cả chuỗi giữ nguyên', async () => {
  await app.book({date: '2026-12-28', startTime: '14:00', endTime: '15:00', title: 'Chuỗi đang chạy', repeatWeekly: true, weeks: 3});
  const [first] = await findByTitle(app, 'Chuỗi đang chạy');

  const response = await cancel(app, first.id, 'following');
  assert.equal(response.status, 409);
  assert.equal(response.body.error, ALREADY_STARTED);
  const statuses = (await findByTitle(app, 'Chuỗi đang chạy')).map((item) => item.status);
  assert.deepEqual(statuses, ['booked', 'booked', 'booked']);
});
