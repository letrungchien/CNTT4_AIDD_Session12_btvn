import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

const ALREADY_CANCELLED = 'Lịch này đã được hủy trước đó';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

const cancel = (id, scope = 'single') => app.api(`/api/bookings/${id}/cancel`, 'PATCH', {scope});
const findByTitle = async (title) => (await app.listBookings()).filter((item) => item.title === title);

test('hủy lịch đã hủy bị từ chối và nói rõ lý do', async () => {
  await app.book({date: '2099-07-01', title: 'Hủy hai lần'});
  const [booking] = await findByTitle('Hủy hai lần');
  assert.equal((await cancel(booking.id)).status, 200);

  const second = await cancel(booking.id);
  assert.equal(second.status, 409);
  assert.equal(second.body.error, ALREADY_CANCELLED);
  assert.equal((await findByTitle('Hủy hai lần'))[0].status, 'cancelled');
});

test('hủy các buổi còn lại từ một buổi đã hủy bị từ chối, buổi sau giữ nguyên', async () => {
  await app.book({date: '2099-08-03', title: 'Chuỗi hủy buổi đầu', repeatWeekly: true, weeks: 3});
  const [first] = await findByTitle('Chuỗi hủy buổi đầu');
  assert.equal((await cancel(first.id)).status, 200);

  const second = await cancel(first.id, 'following');
  assert.equal(second.status, 409);
  assert.equal(second.body.error, ALREADY_CANCELLED);
  const statuses = (await findByTitle('Chuỗi hủy buổi đầu')).map((item) => item.status);
  assert.deepEqual(statuses, ['cancelled', 'booked', 'booked']);
});

test('buổi phía sau đã hủy lẻ không cản việc hủy các buổi còn lại', async () => {
  await app.book({date: '2099-09-07', title: 'Chuỗi hủy buổi cuối', repeatWeekly: true, weeks: 3});
  const [, second, third] = await findByTitle('Chuỗi hủy buổi cuối');
  assert.equal((await cancel(third.id)).status, 200);

  const response = await cancel(second.id, 'following');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.cancelledIds, [second.id]);
  const statuses = (await findByTitle('Chuỗi hủy buổi cuối')).map((item) => item.status);
  assert.deepEqual(statuses, ['booked', 'cancelled', 'cancelled']);
});
