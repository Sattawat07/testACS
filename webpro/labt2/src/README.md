# CSS233 Coding Lab — บท 6–9

เปิด [index.html](index.html) เพื่ออ่านเนื้อหาแบบหน้าเว็บ หรืออ่านไฟล์ JavaScript ตามหมายเลข แต่ละบรรทัดของตัวอย่าง `.js` มีคอมเมนต์อธิบายจุดประสงค์ ส่วน [คู่มือ Markdown เดิม](CSS233_คู่มือสอบเขียนโค้ด_L06-L09.md) ใช้ทบทวนรายละเอียดเพิ่มเติม

## เรียงไฟล์ตามเรื่อง

| ไฟล์ | สิ่งที่ฝึก |
| --- | --- |
| `01-javascript-basics.js` | ตัวแปร ชนิดข้อมูล object/array ฟังก์ชัน async/await และ assert |
| `02-booking-rules.js` | Validation, วันที่/เวลา และกฎการจองแบบ `[start,end)` |
| `03-booking-store.js` | การเก็บข้อมูลใน memory, การค้นหา สร้าง ลบ และ reset |
| `03-express-booking-api.js` | Express, HTTP routes, JSON และ status codes |
| `booking-demo.js` + `demo.html` | DOM, `fetch()` และการแสดงผลบนหน้าเว็บ |
| `04-postgresql-crud.js` | PostgreSQL ผ่าน `pg`, CRUD, parameterized SQL |
| `05-authentication-and-authorization.js` | Session, cookie, AuthN/AuthZ และ role |
| `06-unit-tests.test.js` | Unit tests ด้วย Vitest |
| `07-api-tests.spec.js` | API tests ด้วย Playwright request |
| `07-e2e-tests.spec.js` | Browser E2E tests ด้วย Playwright |
| `08-bug-hunt.js` | ตัวอย่าง bug ที่รันได้และกรอบการรีวิวโค้ด |
| `09-core-tests.test.js` | ชุดทดสอบหลักที่รันได้ทันทีด้วย Node.js |

## คำสั่ง

ใช้ Node.js 22 ขึ้นไป เปิด terminal ในโฟลเดอร์ `labt2` แล้วรัน:

```bash
npm install
npm run learn:basics
npm run learn:bugs
npm run test:core
npm run start
```

เปิด `http://127.0.0.1:4173/` เพื่ออ่านหน้าเว็บ และ `http://127.0.0.1:4173/demo.html` เพื่อลองจองห้อง

สำหรับชุดทดสอบ:

```bash
npm run test:unit
npm run test:api
npm run test:e2e
npm run test:all
```

คำสั่ง `test:api` และ `test:e2e` เปิด server ใน test mode แล้วปิดให้อัตโนมัติ ใช้ port 4173 จึงต้องหยุด `npm run start` ที่เปิดอยู่ก่อน บน Windows ถ้ามี Google Chrome จะใช้ Chrome ที่ติดตั้งอยู่ หากไม่มี ให้รัน `npx playwright install chromium` ก่อน

## เรื่องฐานข้อมูลและ Authentication

`04-postgresql-crud.js` เป็นตัวอย่าง Router สำหรับบท 7 ต้องมี PostgreSQL, environment variables (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) และตาราง `courses(id, name, credits)` ก่อนใช้งานจริง ไฟล์นี้ไม่ได้ต่อกับเดโมจองห้อง เพื่อให้เดโมรันได้โดยไม่ต้องตั้งฐานข้อมูล

`05-authentication-and-authorization.js` แสดงโครง session เพื่อฝึกอ่านและหา bug ยังไม่มีขั้นตอนลงทะเบียน/ตรวจ password จริง การนำไปใช้งานจริงต้องใช้ HTTPS, password hashing, session store ที่เหมาะสม, การป้องกัน CSRF และการตรวจสิทธิ์ตามข้อมูลจริง

## ฝึกแบบข้อสอบเขียนโค้ด

1. ปิดคอมเมนต์ของไฟล์ที่กำลังอ่าน แล้วลองเขียนแต่ละฟังก์ชันเอง
2. เปลี่ยน requirement เช่น “จองได้เฉพาะห้อง A และ B” แล้วแก้ validation กับ test ให้ตรง
3. จงใจเปลี่ยน `<` เป็น `<=` ใน `overlaps()` แล้วดูว่า test ใดจับ bug ได้
4. ลบ `await` หรือ `WHERE` ในตัวอย่าง แล้วอธิบาย input ที่ทำให้ผิด ผลกระทบ และวิธีแก้
5. เวลารีวิว ให้ชี้จุดที่ทำดีด้วยหลักฐาน เช่น “ใช้ `$1` จึงแยกข้อมูลผู้ใช้ออกจาก SQL”

แหล่งเรียนต้นทาง: [บท 6](../L06%20-%20Backend%20basic%20%282%29.pdf) · [บท 7](../L07%20-%20Web-DB%20integration%20%281%29.pdf) · [บท 8](../L08%20-%20Authentication%20%282%29.pdf) · [บท 9](../L09%20-%20Web%20testing.pdf) · [โปรเจกต์ตัวอย่าง](../Room%20booking%20testing.zip)
