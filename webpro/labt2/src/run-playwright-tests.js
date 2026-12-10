// ตัวช่วยรัน Playwright: เปิด server test mode แล้วปิดให้หลัง test เพื่อไม่ทิ้ง process ค้าง
import { spawn } from 'node:child_process'; // เปิด server และ Playwright เป็น child process
import { existsSync } from 'node:fs'; // ตรวจว่าเครื่องมี Google Chrome ติดตั้งหรือไม่
import { fileURLToPath } from 'node:url'; // แปลง URL ของไฟล์เป็น path สำหรับ Node
import { join } from 'node:path'; // ต่อ path โดยรองรับ Windows
const directory = fileURLToPath(new URL('./', import.meta.url)); // โฟลเดอร์ labt2 ที่เก็บทุกไฟล์ตัวอย่าง
const mode = process.argv[2]; // รับ api หรือ e2e จากคำสั่ง npm
const testFile = mode === 'api' ? '07-api-tests.spec.js' : mode === 'e2e' ? '07-e2e-tests.spec.js' : null; // เลือกไฟล์ตามชนิด test
if (!testFile) throw new Error('ใช้ node run-playwright-tests.js api หรือ e2e'); // ปฏิเสธ argument ที่ไม่รู้จัก
const url = 'http://127.0.0.1:4173/api/health'; // health check ของ server test mode
const chromePath = join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'); // ตำแหน่ง Chrome บน Windows
const hasChrome = process.platform === 'win32' && existsSync(chromePath); // ใช้ Chrome ที่ติดตั้งอยู่ได้โดยไม่ดาวน์โหลด browser เพิ่ม
const playwrightCli = fileURLToPath(new URL('./node_modules/@playwright/test/cli.js', import.meta.url)); // เรียก CLI โดยตรงไม่ผ่าน npm shell
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); // helper รอ server เริ่มทำงาน
async function healthReady() { // ตรวจว่า server พร้อมก่อนเริ่ม test
  try { // server อาจยังไม่เปิด
    const response = await fetch(url); // ส่ง GET health check
    return response.ok; // ตอบ true เมื่อ server พร้อม
  } catch { // connection refused ก่อน server เริ่มเป็นเรื่องปกติ
    return false; // ยังไม่พร้อม
  } // จบ try/catch
} // จบฟังก์ชัน healthReady
if (await healthReady()) throw new Error('port 4173 ถูกใช้อยู่ กรุณาหยุด server เดิมก่อนรัน test'); // กันการทดสอบกับ server ผิด mode
const server = spawn(process.execPath, ['03-express-booking-api.js'], { cwd: directory, env: { ...process.env, NODE_ENV: 'test', PORT: '4173' }, stdio: 'ignore' }); // เปิด server ที่ reset ข้อมูลได้
try { // รับผิดชอบปิด server ไม่ว่า test ผ่านหรือไม่
  let ready = false; // เก็บสถานะ server
  for (let attempt = 0; attempt < 40; attempt += 1) { // รอได้สูงสุดประมาณ 10 วินาที
    if (await healthReady()) { ready = true; break; } // ออก loop ทันทีเมื่อพร้อม
    if (server.exitCode !== null) throw new Error('server หยุดก่อนพร้อม'); // แจ้งเมื่อเปิด server ไม่สำเร็จ
    await sleep(250); // เว้นช่วงก่อนลองใหม่
  } // จบ loop รอ server
  if (!ready) throw new Error('server ไม่พร้อมภายในเวลาที่กำหนด'); // รายงาน timeout
  const browserChoice = process.env.PLAYWRIGHT_USE_CHROME ?? (hasChrome ? '1' : '0'); // ให้ผู้ใช้ override browser ได้
  const runner = spawn(process.execPath, [playwrightCli, 'test', testFile], { cwd: directory, env: { ...process.env, EXTERNAL_SERVER: '1', PLAYWRIGHT_USE_CHROME: browserChoice }, stdio: 'inherit' }); // รัน Playwright กับ server นี้
  const code = await new Promise((resolve, reject) => { runner.on('error', reject); runner.on('close', resolve); }); // รอผล test โดยไม่ค้าง shell
  process.exitCode = code ?? 1; // ส่งผลผ่าน/ไม่ผ่านกลับไปให้ npm
} finally { // ทำงานเสมอหลัง test หรือเมื่อมี error
  server.kill(); // ปิด server test mode ที่เปิดไว้
} // จบ try/finally
