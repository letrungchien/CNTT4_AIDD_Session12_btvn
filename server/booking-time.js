// Giờ của lịch đặt là giờ Việt Nam (UTC+7), dù máy chủ chạy ở múi giờ nào.
const VIETNAM_OFFSET = '+07:00';

// Đúng giờ bắt đầu cũng tính là đã bắt đầu.
export function hasStarted({date, startTime}, now) {
  return new Date(`${date}T${startTime}:00${VIETNAM_OFFSET}`) <= now;
}

// BOOKING_NOW chỉ để test đặt giờ cố định. Không đặt biến này khi chạy thật.
export function currentTime() {
  return process.env.BOOKING_NOW ? new Date(process.env.BOOKING_NOW) : new Date();
}
