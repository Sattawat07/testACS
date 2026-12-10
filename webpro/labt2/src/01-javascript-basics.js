// บทพื้นฐาน: รันไฟล์นี้ด้วย `npm run learn:basics` เพื่อดูค่าจริงใน terminal
import assert from 'node:assert/strict'; // ใช้ assert ของ Node เพื่อตรวจตัวอย่างโดยไม่ต้องติดตั้งแพ็กเกจ
const course = 'CSS233'; // const ใช้กับตัวแปรที่ไม่ต้องกำหนดค่าใหม่
let attempts = 0; // let ใช้กับตัวแปรที่ต้องเปลี่ยนค่า
attempts += 1; // เพิ่มจำนวนครั้งที่ลองหนึ่งครั้ง
const seats = 6; // number ใช้เก็บค่าตัวเลข
const isOpen = true; // boolean มีค่า true หรือ false
const empty = null; // null หมายถึงตั้งใจให้ยังไม่มีค่า
const unknown = undefined; // undefined หมายถึงยังไม่ได้กำหนดค่า
const room = { id: 'A', name: 'Orchid', seats }; // object รวมข้อมูลที่สัมพันธ์กัน
const rooms = [room, { id: 'B', name: 'Lotus', seats: 10 }]; // array เก็บหลายรายการตามลำดับ
const roomNames = rooms.map((item) => item.name); // map สร้าง array ใหม่จากแต่ละรายการ
const largeRooms = rooms.filter((item) => item.seats >= 10); // filter เลือกเฉพาะรายการที่ผ่านเงื่อนไข
const foundRoom = rooms.find((item) => item.id === 'A'); // find คืนรายการแรกที่ตรงเงื่อนไข
const anyLargeRoom = rooms.some((item) => item.seats >= 10); // some ตอบ true ถ้ามีอย่างน้อยหนึ่งรายการ
const safeName = room.name?.trim() ?? 'Unknown'; // optional chaining และ nullish coalescing ช่วยจัดการค่าที่อาจไม่มี
const summary = `${course}: ${safeName} has ${seats} seats`; // template literal แทรกค่าลงในข้อความ
function canBook(start, end) { // function รับค่าและส่งผลลัพธ์กลับ
  if (typeof start !== 'number' || typeof end !== 'number') return false; // ตรวจชนิดก่อนเปรียบเทียบ
  return start < end; // เวลาเริ่มต้องน้อยกว่าเวลาจบ
} // จบฟังก์ชัน canBook
const sameRoom = room.id === 'A'; // ใช้ === เพื่อเทียบทั้งค่าและชนิด
const copiedRoom = { ...room, seats: 8 }; // spread สร้าง object ใหม่โดยไม่แก้ต้นฉบับ
async function waitForValue() { // async function คืน Promise เสมอ
  return Promise.resolve(42); // Promise.resolve จำลองผลลัพธ์จากงาน asynchronous
} // จบฟังก์ชัน waitForValue
const answer = await waitForValue(); // await รอ Promise ก่อนใช้ค่าจริง
try { // try ใช้ครอบงานที่อาจโยน error
  assert.deepEqual(roomNames, ['Orchid', 'Lotus']); // ตรวจผลของ map
  assert.equal(largeRooms.length, 1); // ตรวจผลของ filter
  assert.equal(foundRoom.name, 'Orchid'); // ตรวจผลของ find
  assert.equal(anyLargeRoom, true); // ตรวจผลของ some
  assert.equal(canBook(9, 10), true); // กรณีปกติต้องผ่าน
  assert.equal(canBook(10, 10), false); // ขอบเวลาเท่ากันต้องไม่ผ่าน
  assert.equal(copiedRoom.seats, 8); // object ใหม่เปลี่ยนจำนวนที่นั่งได้
  assert.equal(room.seats, 6); // object เดิมต้องไม่เปลี่ยน
  assert.equal(answer, 42); // ตรวจค่าที่ได้หลัง await
  console.log({ attempts, isOpen, empty, unknown, sameRoom, summary }); // แสดงตัวอย่างชนิดข้อมูลและผลลัพธ์
  console.log('พื้นฐาน JavaScript ผ่านทุกตัวอย่าง'); // แจ้งว่าการตรวจทั้งหมดผ่าน
} catch (error) { // catch รับ error จาก assertion หรือโค้ดใน try
  console.error('ตัวอย่างพื้นฐานผิด:', error); // แสดงสาเหตุใน terminal
  process.exitCode = 1; // กำหนด exit code ให้คำสั่งรู้ว่ามีข้อผิดพลาด
} // จบ try/catch
