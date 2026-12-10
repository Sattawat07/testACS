// บท 9: ชุดทดสอบหลักด้วย node:test ที่รันได้ทันทีโดยไม่ต้องติดตั้งแพ็กเกจ
import test from 'node:test'; // ใช้ test runner ที่มากับ Node.js
import assert from 'node:assert/strict'; // ใช้ assertion แบบ strict
import { isValidDate, toMinutes, validateBooking, overlaps, hasConflict } from './02-booking-rules.js'; // นำกฎที่ต้องตรวจมาใช้
import { createBookingStore } from './03-booking-store.js'; // นำ store ที่ต้องตรวจมาใช้
const booking = { room: 'A', date: '2026-11-16', start: '09:00', end: '10:00' }; // ข้อมูล valid สำหรับ Arrange
test('วันที่จริงและปีอธิกสุรทิน', () => { // ตรวจ boundary ของปฏิทิน
  assert.equal(isValidDate('2028-02-29'), true); // วันที่มีจริงต้องผ่าน
  assert.equal(isValidDate('2026-02-29'), false); // วันที่ไม่มีจริงต้องไม่ผ่าน
}); // จบ test วันที่
test('รูปแบบเวลาและลำดับเวลา', () => { // ตรวจ validation ก่อนสร้าง
  assert.equal(toMinutes('09:30'), 570); // เวลา valid แปลงเป็นนาที
  assert.equal(toMinutes('24:00'), null); // ชั่วโมงเกินช่วงต้องไม่ผ่าน
  assert.equal(validateBooking({ ...booking, start: '10:00' }).valid, false); // เริ่มเท่าจบต้องไม่ผ่าน
}); // จบ test เวลา
test('ช่วงทับกับช่วงติดกัน', () => { // ตรวจสูตร half-open interval
  assert.equal(overlaps('09:00', '10:00', '09:30', '10:30'), true); // ทับบางส่วน
  assert.equal(overlaps('09:00', '10:00', '10:00', '11:00'), false); // ติดกันพอดี
}); // จบ test overlap
test('คนละห้องหรือวันไม่ conflict', () => { // ตรวจเงื่อนไขประกอบ
  assert.equal(hasConflict({ ...booking, room: 'B' }, [booking]), false); // คนละห้อง
  assert.equal(hasConflict({ ...booking, date: '2026-11-17' }, [booking]), false); // คนละวัน
}); // จบ test conflict
test('store ไม่สร้างรายการซ้ำและลบได้', () => { // ตรวจ state หลัง operation
  const store = createBookingStore(); // Arrange: เริ่มจาก store ว่าง
  const first = store.create(booking); // Act: สร้างรายการแรก
  assert.ok(first?.id); // Assert: server สร้าง ID ให้
  assert.equal(store.create({ ...booking, start: '09:30', end: '10:30' }), null); // ช่วงทับต้องไม่ถูกสร้าง
  assert.equal(store.list().length, 1); // จำนวนต้องยังเป็นหนึ่ง
  assert.equal(store.remove(first.id), true); // ลบรายการที่มีจริง
  assert.equal(store.list().length, 0); // รายการต้องหาย
}); // จบ test store
