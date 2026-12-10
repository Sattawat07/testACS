// บท 6 และ 9: กฎธุรกิจแยกจาก Express เพื่อให้ทดสอบแบบ unit ได้ง่าย
export const ROOMS = Object.freeze(['A', 'B', 'C']); // ห้องที่ระบบตัวอย่างยอมรับ
export function isValidDate(value) { // ตรวจวันที่รูปแบบ YYYY-MM-DD และวันที่มีอยู่จริง
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false; // ปฏิเสธชนิดหรือรูปแบบที่ผิด
  const [year, month, day] = value.split('-').map(Number); // แยกปี เดือน วันเป็นตัวเลข
  if (year < 1000 || year > 9999) return false; // จำกัดตัวอย่างนี้ให้ใช้ปีปฏิทิน 1000–9999
  const parsed = new Date(Date.UTC(year, month - 1, day)); // สร้างวันที่เพื่อตรวจวันจริงและปีอธิกสุรทิน
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day; // เทียบกลับเพื่อกันวันที่ล้น
} // จบฟังก์ชัน isValidDate
export function toMinutes(value) { // แปลงเวลา HH:MM เป็นนาทีหลังเที่ยงคืน
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null; // ปฏิเสธเวลาไม่ครบหรือเกินช่วง
  const [hours, minutes] = value.split(':').map(Number); // แยกชั่วโมงและนาที
  return hours * 60 + minutes; // คืนค่าจำนวนนาทีที่ใช้เปรียบเทียบได้
} // จบฟังก์ชัน toMinutes
export function validateBooking(input) { // ตรวจข้อมูลก่อนบันทึกหรือส่งเข้า store
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { valid: false, field: 'body' }; // body ต้องเป็น object
  if (!ROOMS.includes(input.room)) return { valid: false, field: 'room' }; // ห้องต้องอยู่ในรายการ
  if (!isValidDate(input.date)) return { valid: false, field: 'date' }; // วันที่ต้องถูกต้องจริง
  const start = toMinutes(input.start); // แปลงเวลาเริ่ม
  const end = toMinutes(input.end); // แปลงเวลาจบ
  if (start === null || end === null || start >= end) return { valid: false, field: 'time' }; // รูปแบบและลำดับเวลาต้องถูก
  return { valid: true, value: { room: input.room, date: input.date, start: input.start, end: input.end } }; // คืนเฉพาะ field ที่อนุญาต
} // จบฟังก์ชัน validateBooking
export function overlaps(startA, endA, startB, endB) { // ตรวจช่วงเวลาแบบ [start,end)
  const values = [startA, endA, startB, endB].map(toMinutes); // แปลงเวลาทั้งสี่ค่าเป็นนาที
  if (values.some((value) => value === null)) throw new TypeError('Invalid HH:MM time'); // ห้ามเปรียบเทียบเวลาที่ไม่ผ่านการตรวจ
  return values[0] < values[3] && values[2] < values[1]; // ใช้ < เพื่อให้ช่วงที่ติดกันไม่ทับกัน
} // จบฟังก์ชัน overlaps
export function hasConflict(booking, existing) { // ตรวจ conflict ตามห้อง วัน และเวลา
  return existing.some((item) => item.room === booking.room && item.date === booking.date && overlaps(booking.start, booking.end, item.start, item.end)); // คนละห้องหรือวันจองพร้อมกันได้
} // จบฟังก์ชัน hasConflict
