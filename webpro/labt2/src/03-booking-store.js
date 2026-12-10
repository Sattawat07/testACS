// บท 6: ตัวอย่าง in-memory store ที่ข้อมูลหายเมื่อหยุด server
import { randomUUID } from 'node:crypto'; // ใช้ ID สุ่มที่ไม่ซ้ำง่าย
import { hasConflict } from './02-booking-rules.js'; // ใช้กฎธุรกิจที่แยกไว้
export function createBookingStore() { // สร้าง store ใหม่สำหรับแต่ละชุดทดสอบหรือ server
  let records = []; // เก็บรายการในหน่วยความจำของ process
  const copy = (item) => ({ ...item }); // ส่งสำเนาเพื่อไม่ให้ผู้เรียกแก้ข้อมูลภายในตรง ๆ
  return { // เปิดเฉพาะการทำงานที่ต้องใช้
    list(date) { // คืนรายการทั้งหมดหรือเฉพาะวันที่ระบุ
      return records.filter((item) => !date || item.date === date).map(copy); // filter ก่อนแล้วค่อย copy
    }, // จบ method list
    create(booking) { // เพิ่มรายการเมื่อไม่ชนของเดิม
      if (hasConflict(booking, records)) return null; // null ใช้แทนผลว่าช่วงเวลาชนกัน
      const saved = { id: randomUUID(), ...booking }; // ใส่ ID ที่ server สร้างเอง
      records.push(saved); // บันทึกใน memory
      return copy(saved); // คืนสำเนาของรายการที่สร้าง
    }, // จบ method create
    remove(id) { // ลบรายการด้วย ID
      const index = records.findIndex((item) => item.id === id); // หา index ของรายการ
      if (index < 0) return false; // ไม่พบรายการจึงลบไม่ได้
      records.splice(index, 1); // ลบหนึ่งรายการที่ index นั้น
      return true; // แจ้งว่าลบสำเร็จ
    }, // จบ method remove
    reset() { // ใช้ใน test mode เพื่อให้ test ไม่พึ่งข้อมูลกัน
      records = []; // ล้างรายการทั้งหมด
    } // จบ method reset
  }; // จบ object ที่คืน
} // จบฟังก์ชัน createBookingStore
