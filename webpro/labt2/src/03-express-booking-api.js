// บท 6 และ 9: API จองห้องที่ใช้ฝึก status, validation, conflict และการทดสอบ
import express from 'express'; // ใช้ Express สร้าง HTTP API และเสิร์ฟหน้าเว็บ
import { fileURLToPath } from 'node:url'; // แปลง URL ของไฟล์ปัจจุบันเป็น path
import { ROOMS, isValidDate, validateBooking } from './02-booking-rules.js'; // นำกฎที่ผ่านการแยกส่วนมาใช้
import { createBookingStore } from './03-booking-store.js'; // นำ in-memory store มาใช้
const app = express(); // สร้าง Express application
const store = createBookingStore(); // สร้างข้อมูลแยกสำหรับ process นี้
const testMode = process.env.NODE_ENV === 'test'; // เปิด reset endpoint เฉพาะตอนรัน test
const port = Number(process.env.PORT || 4173); // ใช้ port จาก environment หรือ 4173
const staticDir = fileURLToPath(new URL('./', import.meta.url)); // โฟลเดอร์ labt2 ใช้เสิร์ฟ HTML/CSS/JS
app.use(express.json({ limit: '20kb' })); // อ่าน JSON และจำกัดขนาด body
app.use(express.static(staticDir)); // เปิดไฟล์หน้าเว็บจากโฟลเดอร์นี้
app.get('/api/health', (_req, res) => res.json({ status: 'ok' })); // health check ให้ test รอ server พร้อม
app.get('/api/rooms', (_req, res) => res.json({ rooms: ROOMS })); // คืนห้องที่เลือกได้
app.get('/api/bookings', (req, res) => { // อ่านรายการจองพร้อมกรองวันที่
  const { date } = req.query; // อ่าน query string เช่น ?date=2026-11-16
  if (date !== undefined && !isValidDate(date)) return res.status(400).json({ error: 'INVALID_DATE' }); // ปฏิเสธวันที่ที่กรองผิด
  return res.status(200).json({ bookings: store.list(date) }); // คืนรายการเป็น JSON
}); // จบ GET /api/bookings
app.post('/api/bookings', (req, res) => { // สร้างรายการจองใหม่
  const result = validateBooking(req.body); // ตรวจ input ที่ server แม้ form จะตรวจแล้ว
  if (!result.valid) return res.status(400).json({ error: 'VALIDATION_ERROR', field: result.field }); // ข้อมูลผิดต้องไม่บันทึก
  const booking = store.create(result.value); // บันทึกหลังผ่านการตรวจ
  if (!booking) return res.status(409).json({ error: 'BOOKING_CONFLICT' }); // เวลาชนรายการเดิม
  return res.status(201).json({ booking }); // ส่งข้อมูลที่สร้างกลับให้ client
}); // จบ POST /api/bookings
app.delete('/api/bookings/:id', (req, res) => { // ลบรายการตาม path parameter
  if (!store.remove(req.params.id)) return res.status(404).json({ error: 'NOT_FOUND' }); // ไม่พบ ID ต้องตอบ 404
  return res.status(204).send(); // ลบสำเร็จโดยไม่ส่ง body
}); // จบ DELETE /api/bookings/:id
if (testMode) { // endpoint ต่อไปนี้มีไว้ให้ test เท่านั้น
  app.post('/api/test/reset', (req, res) => { // ล้างข้อมูลก่อนแต่ละ test
    if (req.get('x-test-token') !== 'classroom-test-only') return res.status(403).json({ error: 'FORBIDDEN' }); // จำกัดการใช้ endpoint ตัวอย่าง
    store.reset(); // ทำให้ test เริ่มจากข้อมูลว่าง
    return res.status(200).json({ reset: true }); // แจ้งว่าล้างข้อมูลแล้ว
  }); // จบ POST /api/test/reset
} // จบเงื่อนไข test mode
app.use('/api', (_req, res) => res.status(404).json({ error: 'NOT_FOUND' })); // จัดการ API path ที่ไม่มี route
app.use((error, _req, res, _next) => { // จัดการ error จาก middleware หรือ route
  if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ error: 'INVALID_JSON' }); // JSON ผิดรูปแบบ
  if (error?.type === 'entity.too.large') return res.status(413).json({ error: 'PAYLOAD_TOO_LARGE' }); // body ใหญ่เกิน
  console.error(error); // รายละเอียดภายในอยู่ใน log ของ server
  return res.status(500).json({ error: 'INTERNAL_ERROR' }); // client ได้ข้อความที่ไม่เผยรายละเอียดภายใน
}); // จบ error handler
app.listen(port, '127.0.0.1', () => console.log(`เปิด http://127.0.0.1:${port}/`)); // เริ่มรับคำขอเฉพาะเครื่องนี้
