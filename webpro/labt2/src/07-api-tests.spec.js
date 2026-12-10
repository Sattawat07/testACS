// บท 9: API tests ด้วย Playwright request fixture โดยไม่ต้องเปิดหน้าเว็บ
import { test, expect } from '@playwright/test'; // นำ Playwright test runner และ assertion มาใช้
const booking = { room: 'A', date: '2026-11-16', start: '09:00', end: '10:00' }; // ข้อมูลจองที่ valid
test.beforeEach(async ({ request }) => { // เตรียมข้อมูลสะอาดก่อนแต่ละ test
  const response = await request.post('/api/test/reset', { headers: { 'x-test-token': 'classroom-test-only' } }); // เรียก reset เฉพาะ test mode
  expect(response.status()).toBe(200); // ยืนยันว่า reset สำเร็จจริง
}); // จบ beforeEach
test('สร้างรายการถูกต้องได้ 201 และข้อมูลตรง', async ({ request }) => { // ตรวจ contract กรณีสำเร็จ
  const response = await request.post('/api/bookings', { data: booking }); // ส่ง JSON ไป API
  expect(response.status()).toBe(201); // สร้างใหม่ควรได้ 201
  expect(await response.json()).toMatchObject({ booking }); // body ต้องมีข้อมูลที่ส่งไป
}); // จบ test สร้าง
test('เวลาที่ไม่ถูกต้องได้ 400 และไม่เพิ่มรายการ', async ({ request }) => { // ตรวจ negative case
  const response = await request.post('/api/bookings', { data: { ...booking, start: '10:00' } }); // เวลาเริ่มเท่าจบ
  expect(response.status()).toBe(400); // invalid input ต้องได้ 400
  expect(await response.json()).toMatchObject({ error: 'VALIDATION_ERROR', field: 'time' }); // error บอก field ที่ผิด
  const list = await request.get('/api/bookings'); // อ่าน state หลังคำขอผิด
  expect((await list.json()).bookings).toHaveLength(0); // ต้องไม่มีข้อมูลหลุดเข้า store
}); // จบ test input ผิด
test('ช่วงทับกันได้ 409 และยังมีเพียงรายการเดียว', async ({ request }) => { // ตรวจ conflict และ side effect
  expect((await request.post('/api/bookings', { data: booking })).status()).toBe(201); // Arrange: มีรายการเดิม
  const response = await request.post('/api/bookings', { data: { ...booking, start: '09:30', end: '10:30' } }); // Act: ส่งช่วงทับ
  expect(response.status()).toBe(409); // Assert: ต้องตอบ conflict
  const list = await request.get('/api/bookings'); // อ่านรายการหลังถูกปฏิเสธ
  expect((await list.json()).bookings).toHaveLength(1); // ตรวจว่าไม่ได้สร้างรายการซ้ำ
}); // จบ test ช่วงทับ
test('ช่วงติดกันสร้างได้', async ({ request }) => { // ตรวจขอบของ half-open interval
  await request.post('/api/bookings', { data: booking }); // Arrange: มี 09:00–10:00
  const response = await request.post('/api/bookings', { data: { ...booking, start: '10:00', end: '11:00' } }); // Act: จอง 10:00–11:00
  expect(response.status()).toBe(201); // Assert: ช่วงติดกันต้องยอมรับ
}); // จบ test ช่วงติดกัน
test('ลบรายการแล้ว GET ไม่พบรายการนั้น', async ({ request }) => { // ตรวจ DELETE และ state
  const created = await request.post('/api/bookings', { data: booking }); // สร้างข้อมูลก่อน
  const data = await created.json(); // อ่าน ID ที่ server สร้าง
  const removed = await request.delete(`/api/bookings/${data.booking.id}`); // ลบตาม ID
  expect(removed.status()).toBe(204); // ลบสำเร็จโดยไม่มี body
  const list = await request.get('/api/bookings'); // อ่าน state หลังลบ
  expect((await list.json()).bookings).toHaveLength(0); // รายการต้องหาย
}); // จบ test DELETE
