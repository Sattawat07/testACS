// บท 9: E2E tests เปิด browser แล้วทำตามเส้นทางผู้ใช้จริง
import { test, expect } from '@playwright/test'; // ใช้ page fixture และ retryable assertions
const booking = { room: 'A', date: '2026-11-16', start: '09:00', end: '10:00' }; // ข้อมูลสำหรับกรอก form
test.beforeEach(async ({ request }) => { // ล้างข้อมูลที่ server ก่อนทุก test
  const response = await request.post('/api/test/reset', { headers: { 'x-test-token': 'classroom-test-only' } }); // test-only endpoint
  expect(response.status()).toBe(200); // ยืนยัน isolation
}); // จบ beforeEach
async function fillBooking(page, data) { // helper ลดโค้ดกรอกซ้ำ
  await page.getByLabel('ห้อง', { exact: true }).selectOption(data.room); // เลือกห้องตาม label
  await page.getByLabel('วันที่').fill(data.date); // กรอกวันที่
  await page.getByLabel('เวลาเริ่ม').fill(data.start); // กรอกเวลาเริ่ม
  await page.getByLabel('เวลาจบ').fill(data.end); // กรอกเวลาจบ
} // จบ helper
test('จองผ่านหน้าเว็บแล้วเห็นผลสำเร็จ', async ({ page }) => { // ทดสอบ user journey สำคัญ
  await page.goto('/demo.html'); // เปิดหน้าจองตัวอย่าง
  await fillBooking(page, booking); // กรอกข้อมูลที่ถูกต้อง
  await page.getByRole('button', { name: 'จองห้อง' }).click(); // กดปุ่มส่ง form
  await expect(page.getByRole('status')).toContainText('จองสำเร็จ'); // รอข้อความยืนยัน
  await expect(page.locator('#booking-count')).toHaveText('1 รายการ'); // รายการใหม่แสดงบนหน้า
}); // จบ test จองสำเร็จ
test('จองทับแล้วเห็นข้อความผิดพลาด', async ({ page, request }) => { // ตรวจ API และ UI ทำงานร่วมกัน
  await request.post('/api/bookings', { data: booking }); // เตรียมรายการเดิมด้วย API
  await page.goto('/demo.html'); // เปิดหน้าเว็บหลังเตรียมข้อมูล
  await fillBooking(page, { ...booking, start: '09:30', end: '10:30' }); // กรอกช่วงเวลาทับกัน
  await page.getByRole('button', { name: 'จองห้อง' }).click(); // ส่งคำขอผ่าน UI
  await expect(page.getByRole('status')).toContainText('มีคนจองแล้ว'); // ต้องแสดง error ให้ผู้ใช้เห็น
  await expect(page.locator('#booking-count')).toHaveText('1 รายการ'); // จำนวนรายการไม่เพิ่ม
}); // จบ test จองทับ
