// บท 7: Router สำหรับ Course API ที่ใช้ PostgreSQL แทน array ใน memory
// ไฟล์นี้เป็นตัวอย่างแยก ไม่ถูกเปิดโดย server จองห้อง เพราะต้องมี PostgreSQL และตาราง courses จริง
import express from 'express'; // ใช้ Router ของ Express แยก route ตามเรื่อง
import pg from 'pg'; // ใช้ node-postgres ติดต่อ PostgreSQL จาก backend เท่านั้น
const { Pool } = pg; // ดึง class Pool จากแพ็กเกจ pg
const pool = new Pool({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT || 5432), user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME }); // อ่าน credentials จาก environment
export const courseRouter = express.Router(); // สร้าง router ที่นำไปติดตั้งด้วย app.use('/api/courses', courseRouter)
function validId(raw) { // ตรวจ path parameter ก่อนส่งเข้า SQL
  const id = Number(raw); // แปลง string เป็น number
  return Number.isSafeInteger(id) && id > 0 ? id : null; // ID ต้องเป็นจำนวนเต็มบวกที่ปลอดภัย
} // จบฟังก์ชัน validId
function validCourse(body) { // ตรวจข้อมูล course ก่อน INSERT หรือ UPDATE
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null; // body ต้องเป็น object
  const { name, credits } = body; // อ่าน field ที่โจทย์กำหนด
  if (typeof name !== 'string' || !name.trim() || name.length > 150) return null; // ชื่อต้องไม่ว่างหรือยาวเกิน
  if (!Number.isInteger(credits) || credits < 1 || credits > 6) return null; // credits ต้องเป็น integer 1–6
  return { name: name.trim(), credits }; // คืนค่าที่ผ่านการตรวจและ trim แล้ว
} // จบฟังก์ชัน validCourse
courseRouter.get('/', async (_req, res) => { // GET /api/courses อ่านทั้งหมด
  try { // ฐานข้อมูลอาจไม่พร้อมหรือ query อาจผิด
    const result = await pool.query('SELECT id, name, credits FROM courses ORDER BY id'); // SELECT โดยใช้ connection จาก pool
    return res.status(200).json(result.rows); // ส่ง array ของ record กลับ
  } catch (error) { // จับข้อผิดพลาดจาก PostgreSQL
    console.error(error); // log รายละเอียดภายในที่ server
    return res.status(500).json({ error: 'Unable to retrieve courses' }); // ไม่เผย SQL หรือ credential ให้ client
  } // จบ try/catch
}); // จบ GET ทั้งหมด
courseRouter.get('/:id', async (req, res) => { // GET /api/courses/:id อ่านหนึ่งรายการ
  const id = validId(req.params.id); // ตรวจ ID ก่อน query
  if (id === null) return res.status(400).json({ error: 'Invalid ID' }); // ID รูปแบบผิดเป็น 400
  try { // จัดการ query error
    const result = await pool.query('SELECT id, name, credits FROM courses WHERE id = $1', [id]); // bind ID เป็นค่า ไม่ต่อ SQL string
    if (result.rows.length === 0) return res.status(404).json({ error: 'Course not found' }); // ID ถูกต้องแต่ไม่พบเป็น 404
    return res.status(200).json(result.rows[0]); // คืน object รายการเดียว
  } catch (error) { // จับ error ของฐานข้อมูล
    console.error(error); // เก็บรายละเอียดใน server log
    return res.status(500).json({ error: 'Unable to retrieve course' }); // ตอบ error ที่ควบคุมได้
  } // จบ try/catch
}); // จบ GET ตาม ID
courseRouter.post('/', async (req, res) => { // POST /api/courses สร้างรายการ
  const course = validCourse(req.body); // ตรวจ body ที่ server
  if (!course) return res.status(400).json({ error: 'Invalid course data' }); // ค่าผิดไม่เข้า query
  try { // จัดการ query error
    const result = await pool.query('INSERT INTO courses (name, credits) VALUES ($1, $2) RETURNING id, name, credits', [course.name, course.credits]); // ใช้ placeholder ทั้งสองค่า
    return res.status(201).json(result.rows[0]); // RETURNING ให้ข้อมูลที่เพิ่งสร้าง
  } catch (error) { // จับ constraint หรือ connection error
    console.error(error); // log ภายใน
    return res.status(500).json({ error: 'Unable to create course' }); // ตอบ 500 สำหรับกรณีไม่คาดไว้
  } // จบ try/catch
}); // จบ POST
courseRouter.put('/:id', async (req, res) => { // PUT /api/courses/:id แก้ข้อมูล
  const id = validId(req.params.id); // ตรวจ ID
  const course = validCourse(req.body); // ตรวจ body
  if (id === null || !course) return res.status(400).json({ error: 'Invalid course data or ID' }); // ค่าผิดเป็น 400
  try { // จัดการ query error
    const result = await pool.query('UPDATE courses SET name = $1, credits = $2 WHERE id = $3 RETURNING id, name, credits', [course.name, course.credits, id]); // WHERE จำกัดแถวที่แก้
    if (result.rows.length === 0) return res.status(404).json({ error: 'Course not found' }); // ไม่มีแถวที่แก้เป็น 404
    return res.status(200).json(result.rows[0]); // คืนข้อมูลหลังแก้
  } catch (error) { // จับข้อผิดพลาดจากฐานข้อมูล
    console.error(error); // log ภายใน
    return res.status(500).json({ error: 'Unable to update course' }); // ไม่เผยรายละเอียดภายใน
  } // จบ try/catch
}); // จบ PUT
courseRouter.delete('/:id', async (req, res) => { // DELETE /api/courses/:id ลบหนึ่งรายการ
  const id = validId(req.params.id); // ตรวจ ID
  if (id === null) return res.status(400).json({ error: 'Invalid ID' }); // ID ผิดเป็น 400
  try { // จัดการ query error
    const result = await pool.query('DELETE FROM courses WHERE id = $1 RETURNING id', [id]); // WHERE กันการลบทั้งตาราง
    if (result.rows.length === 0) return res.status(404).json({ error: 'Course not found' }); // ไม่มีแถวที่ลบเป็น 404
    return res.status(204).send(); // 204 ต้องไม่มี response body
  } catch (error) { // จับข้อผิดพลาดจากฐานข้อมูล
    console.error(error); // log ภายใน
    return res.status(500).json({ error: 'Unable to delete course' }); // ตอบข้อความที่ควบคุมได้
  } // จบ try/catch
}); // จบ DELETE
