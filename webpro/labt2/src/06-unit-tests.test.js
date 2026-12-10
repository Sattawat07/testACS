// บท 9: Unit tests ด้วย Vitest ตรวจ logic โดยไม่ต้องเปิด browser หรือ database
import { describe, expect, test } from 'vitest'; // นำเครื่องมือกำหนด test และ assertion มาใช้
import { isValidDate, toMinutes, validateBooking, overlaps, hasConflict } from './02-booking-rules.js'; // ทดสอบฟังก์ชันแยกส่วน
const base = { room: 'A', date: '2026-11-16', start: '09:00', end: '10:00' }; // ข้อมูลตั้งต้นที่ valid
describe('ตรวจวันและเวลา', () => { // รวม test ที่เกี่ยวข้องกัน
  test('ปีอธิกสุรทินมี 29 กุมภาพันธ์', () => { // ตรวจวันที่ตรงขอบ
    expect(isValidDate('2028-02-29')).toBe(true); // 2028 เป็นปีอธิกสุรทิน
    expect(isValidDate('2026-02-29')).toBe(false); // 2026 ไม่มีวันที่ 29 กุมภาพันธ์
  }); // จบ test วันที่
  test.each(['24:00', '9:00', '12:60', 'abc', null])('ปฏิเสธเวลาผิดรูปแบบ: %s', (value) => { // ทดสอบหลาย input ในกลุ่ม invalid
    expect(toMinutes(value)).toBeNull(); // ค่าผิดต้องไม่แปลงเป็นนาที
  }); // จบ test.each
}); // จบกลุ่มวันและเวลา
describe('กฎการจอง', () => { // รวม test business rules
  test('ช่วงที่ทับกันต้องเป็น conflict', () => { // ตรวจกรณีทับบางส่วน
    expect(overlaps('09:00', '10:00', '09:30', '10:30')).toBe(true); // ผลต้องเป็น true
  }); // จบ test ช่วงทับ
  test('ช่วงที่ติดกันพอดีไม่ทับกัน', () => { // ตรวจ boundary ที่มักเขียน <= ผิด
    expect(overlaps('09:00', '10:00', '10:00', '11:00')).toBe(false); // [start,end) ยอมให้ต่อกัน
  }); // จบ test ช่วงติดกัน
  test('เวลาเริ่มเท่าเวลาจบต้องไม่ผ่าน validation', () => { // ตรวจ input ผิด
    expect(validateBooking({ ...base, start: '10:00' })).toMatchObject({ valid: false, field: 'time' }); // ต้องระบุ field ที่ผิด
  }); // จบ test validation
  test('คนละห้องในเวลาเดียวกันไม่ชนกัน', () => { // ตรวจเงื่อนไข room
    expect(hasConflict({ ...base, room: 'B' }, [base])).toBe(false); // ห้อง B ใช้พร้อม A ได้
  }); // จบ test คนละห้อง
  test('คนละวันในห้องเดียวกันไม่ชนกัน', () => { // ตรวจเงื่อนไข date
    expect(hasConflict({ ...base, date: '2026-11-17' }, [base])).toBe(false); // คนละวันจองได้
  }); // จบ test คนละวัน
}); // จบกลุ่มกฎการจอง
