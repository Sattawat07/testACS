// บท 6–9: รันด้วย `npm run learn:bugs` เพื่อดู bug และเหตุผลที่ test จับได้
import assert from 'node:assert/strict'; // ใช้ assertion มาตรวจพฤติกรรม
import { overlaps, validateBooking } from './02-booking-rules.js'; // ใช้ implementation ที่ถูกต้องเทียบ
function wrongOverlap(startA, endA, startB, endB) { // โค้ดผิดที่มักเจอในข้อสอบ
  return startA <= endB && startB <= endA; // <= นับช่วงที่ติดกันว่า overlap ผิดกฎ [start,end)
} // จบตัวอย่างโค้ดผิด
const existing = ['09:00', '10:00']; // รายการจองเดิม
const adjacent = ['10:00', '11:00']; // รายการใหม่ที่เริ่มตรงเวลาจบของเดิม
const wrongResult = wrongOverlap(...existing, ...adjacent); // ผลผิดจาก implementation ที่มี bug
const rightResult = overlaps(...existing, ...adjacent); // ผลที่ถูกตาม requirement
assert.equal(wrongResult, true); // แสดงว่า bug ทำให้ช่วงติดกันถูกมองว่าชน
assert.equal(rightResult, false); // แสดงว่ากฎจริงยอมให้ช่วงติดกัน
const invalid = { room: 'A', date: '2026-02-30', start: '10:00', end: '09:00' }; // วันที่ไม่มีจริงและเวลาย้อนกลับ
assert.equal(validateBooking(invalid).valid, false); // server ต้องปฏิเสธ input นี้
console.log('ตัวอย่าง bug: ใช้ <= แล้วจองช่วงติดกันไม่ได้'); // อธิบาย input ที่กระตุ้น bug
console.log('วิธีแก้: ใช้ < และเพิ่ม unit test + API test สำหรับช่วงที่ติดกัน'); // อธิบายวิธีแก้และพิสูจน์
console.log('จุดที่โค้ดทำดี: แยก validateBooking ออกมา จึงตรวจ logic ได้โดยไม่เปิด server'); // ตัวอย่างการชี้จุดดีพร้อมเหตุผล
// สถานการณ์ 1: ลืม await pool.query() จะได้ Promise แทน result.rows
// สถานการณ์ 2: ต่อ input ลง SQL string โดยตรงเสี่ยง SQL injection; ใช้ $1 และ values array
// สถานการณ์ 3: DELETE ไม่มี WHERE อาจลบทุกแถว; ต้องจำกัดด้วย ID และตรวจ RETURNING
// สถานการณ์ 4: ส่ง res.status(400).json(...) แล้วไม่ return อาจส่ง response ซ้ำ
// สถานการณ์ 5: ซ่อนปุ่ม Delete ใน UI แต่ route ไม่ตรวจสิทธิ์ ผู้ใช้ยังเรียก API ตรงได้
// สถานการณ์ 6: API ตอบ 409 แต่ยังเพิ่มข้อมูล ต้องตรวจ state หลัง response ด้วย API test
// สถานการณ์ 7: E2E test ใช้ข้อมูลร่วมกันโดยไม่ reset อาจผ่านบ้างไม่ผ่านบ้าง
