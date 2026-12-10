// บท 8: ตัวอย่างโครง session และ authorization สำหรับอ่านสอบ ไม่ใช่ระบบ login สำเร็จรูป
// งานจริงต้องมีขั้นตรวจ password hash, session store ที่เหมาะกับการ deploy, CSRF protection และ HTTPS
import { randomBytes } from 'node:crypto'; // CSPRNG สำหรับสร้าง session ID ที่เดายาก
const sessions = new Map(); // เก็บ session ใน memory เพื่ออธิบาย flow; รีสตาร์ตแล้วหาย
const ttlMs = 30 * 60 * 1000; // กำหนดอายุ session ตัวอย่าง 30 นาที
function parseCookie(header, name) { // อ่าน cookie ตามชื่อจาก request header
  const item = (header ?? '').split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`)); // หา cookie ที่ชื่อตรง
  return item ? item.slice(name.length + 1) : null; // คืนค่า cookie หรือ null
} // จบฟังก์ชัน parseCookie
export function beginSession(res, user) { // เรียกหลังตรวจ password หรือปัจจัยอื่นสำเร็จแล้วเท่านั้น
  const id = randomBytes(32).toString('hex'); // สร้าง ID ใหม่เพื่อป้องกัน session fixation
  sessions.set(id, { userId: user.id, role: user.role, expiresAt: Date.now() + ttlMs }); // เก็บข้อมูลเท่าที่จำเป็น
  res.setHeader('Set-Cookie', `__Host-sid=${id}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=1800`); // browser ถือเพียง ID ผ่าน secure cookie
  return id; // คืน ID เผื่อโค้ดฝั่ง server ต้องใช้ต่อ
} // จบฟังก์ชัน beginSession
export function requireSession(req, res, next) { // middleware ตรวจตัวตนก่อนเข้า route ที่ป้องกัน
  const id = parseCookie(req.headers.cookie, '__Host-sid'); // อ่าน ID จาก cookie
  const session = id ? sessions.get(id) : null; // ค้น session ที่ server
  if (!session || session.expiresAt <= Date.now()) return res.status(401).json({ error: 'AUTH_REQUIRED' }); // ไม่มีหรือหมดอายุเป็น 401
  req.user = { id: session.userId, role: session.role }; // ใส่ตัวตนที่ server ยืนยันแล้วลง request
  return next(); // ส่งต่อไปยัง route หรือ middleware ถัดไป
} // จบฟังก์ชัน requireSession
export function requireRole(role) { // สร้าง middleware สำหรับสิทธิ์ตาม role
  return (req, res, next) => { // middleware ทำงานหลัง requireSession
    if (req.user?.role !== role) return res.status(403).json({ error: 'FORBIDDEN' }); // login แล้วแต่ role ไม่พอเป็น 403
    return next(); // มีสิทธิ์แล้วจึงทำ operation ต่อ
  }; // คืน middleware function
} // จบฟังก์ชัน requireRole
export function endSession(req, res) { // logout ต้องทำให้ ID เดิมใช้ต่อไม่ได้
  const id = parseCookie(req.headers.cookie, '__Host-sid'); // อ่าน ID ที่ browser ส่งมา
  if (id) sessions.delete(id); // เพิกถอน session ที่ server
  res.setHeader('Set-Cookie', '__Host-sid=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'); // สั่ง browser ลบ cookie
  return res.status(204).send(); // ตอบสำเร็จโดยไม่มี body
} // จบฟังก์ชัน endSession
// แนวสอบ: AuthN ตรวจว่าใครเป็นผู้ใช้ ส่วน AuthZ ตรวจว่าคนนั้นทำสิ่งนั้นได้หรือไม่
// แนวสอบ: ซ่อนปุ่มในหน้าเว็บไม่พอ เพราะผู้ใช้ส่ง HTTP request ไปยัง API ตรง ๆ ได้
// แนวสอบ: ห้ามเชื่อ userId ที่ client ส่งมาแทน req.user ที่ server ยืนยันแล้ว
// แนวสอบ: password ต้องเก็บด้วยอัลกอริทึมสำหรับ password hashing เช่น Argon2id พร้อม salt เฉพาะรหัส
// แนวสอบ: JWT payload อ่านได้เพราะ Base64URL ไม่ใช่ encryption และต้องตรวจ signature/claims ก่อนใช้
// แนวสอบ: OAuth 2.0 เกี่ยวกับ delegated authorization ส่วน OIDC เพิ่มการยืนยันตัวตน
// แนวสอบ: cookie ที่ส่งอัตโนมัติกับคำขอเปลี่ยนข้อมูลต้องคิดเรื่อง CSRF ด้วย
