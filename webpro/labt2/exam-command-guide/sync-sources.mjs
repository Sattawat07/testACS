import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const guideDir = fileURLToPath(new URL('./', import.meta.url));
const sandbox = { window: {} };
runInNewContext(readFileSync(join(guideDir, 'catalog.js'), 'utf8'), sandbox);
const catalog = sandbox.window.CSS233_CATALOG || [];
const indexHtml = readFileSync(join(guideDir, 'index.html'), 'utf8');

const localAssets = new Set(['styles.css', 'catalog.js', 'app.js', 'sources.js']);
const hrefs = new Set();

for (const cmd of catalog) {
  if (cmd.origin?.href) hrefs.add(cmd.origin.href);
}

for (const [, ref] of indexHtml.matchAll(/\bhref="([^"]+)"/g)) {
  if (ref.startsWith('#') || /^https?:\/\//.test(ref) || localAssets.has(ref)) continue;
  hrefs.add(ref);
}

const fileDescriptions = {
  '../Lab6/package.json': 'ไฟล์ตั้งค่าแพ็กเกจของโปรเจกต์ Lab 6',
  '../Lab6/app.js': 'Express Books API (GET, POST, Params) ของ Lab 6',
  '../Lab6/public/index.html': 'หน้าเว็บ Static ที่เสิร์ฟจาก Express ใน Lab 6',
  '../Lab7/database/schema.sql': 'โครงสร้างตาราง courses และข้อมูลเริ่มต้นของ Lab 7',
  '../Lab7/src/db.js': 'ตั้งค่า PostgreSQL Connection Pool (pg) ของ Lab 7',
  '../Lab7/src/server.js': 'Express + PostgreSQL CRUD API รายวิชาของ Lab 7',
  '../Lab7/public/app.js': 'โค้ด Frontend เรียก fetch CRUD รายวิชาของ Lab 7',
  '../Lab8/server.js': 'ระบบ Login, Cookie, Session และส่งรหัส OTP ของ Lab 8',
  '../Lab8/front/index.html': 'หน้าฟอร์ม Login และยืนยัน OTP ของ Lab 8',
  '../Lab8/server.test.js': 'ชุดทดสอบ Negative Test สำหรับ POST /otp ของ Lab 8',
  '../src/package.json': 'สคริปต์รัน Vitest และ Playwright ของชุดตัวอย่างบท 9',
  '../src/02-booking-rules.js': 'ฟังก์ชันกฎการจองห้องและการตรวจเวลาทับกัน (Unit Logic)',
  '../src/03-booking-store.js': 'In-memory Store จัดการเพิ่ม/อ่าน/ลบข้อมูลการจอง',
  '../src/03-express-booking-api.js': 'Express API ระบบจองห้องพร้อม endpoint สำหรับรีเซ็ตตอน Test',
  '../src/demo.html': 'หน้าเว็บฟอร์มจองห้องสำหรับทดสอบ E2E ด้วย Playwright',
  '../src/booking-demo.js': 'สคริปต์ฝั่งหน้าเว็บจองห้อง จัดการ HTTP 409 และ Network Error',
  '../src/06-unit-tests.test.js': 'ตัวอย่าง Unit Tests ทดสอบกฎการจองด้วย Vitest',
  '../src/07-api-tests.spec.js': 'ตัวอย่าง API Tests ทดสอบ HTTP Status และ State ด้วย Playwright',
  '../src/07-e2e-tests.spec.js': 'ตัวอย่าง E2E Tests จำลองผู้ใช้กรอกฟอร์มจองห้องบนเบราว์เซอร์',
  '../src/playwright.config.js': 'ไฟล์ตั้งค่า Playwright Projects (API/Chromium) และ webServer'
};

function classifyGroup(href) {
  if (href.startsWith('../Lab6/')) return { chapter: '6', groupLabel: 'บท 6 · Backend (Lab6)' };
  if (href.startsWith('../Lab7/')) return { chapter: '7', groupLabel: 'บท 7 · Database (Lab7)' };
  if (href.startsWith('../Lab8/')) return { chapter: '8', groupLabel: 'บท 8 · Auth & OTP (Lab8)' };
  return { chapter: '9', groupLabel: 'บท 9 · ระบบจองห้อง & Tests' };
}

function detectLanguage(href) {
  const ext = extname(href).toLowerCase();
  if (ext === '.js' || ext === '.mjs') return 'JavaScript';
  if (ext === '.json') return 'JSON';
  if (ext === '.sql') return 'SQL';
  if (ext === '.html') return 'HTML';
  return 'Code';
}

const orderPriority = [
  '../Lab6/app.js',
  '../Lab6/public/index.html',
  '../Lab6/package.json',
  '../Lab7/src/server.js',
  '../Lab7/src/db.js',
  '../Lab7/public/app.js',
  '../Lab7/database/schema.sql',
  '../Lab8/server.js',
  '../Lab8/server.test.js',
  '../Lab8/front/index.html',
  '../src/02-booking-rules.js',
  '../src/03-booking-store.js',
  '../src/03-express-booking-api.js',
  '../src/demo.html',
  '../src/booking-demo.js',
  '../src/06-unit-tests.test.js',
  '../src/07-api-tests.spec.js',
  '../src/07-e2e-tests.spec.js',
  '../src/playwright.config.js',
  '../src/package.json'
];

const sortedHrefs = [...hrefs].sort((a, b) => {
  const ia = orderPriority.indexOf(a);
  const ib = orderPriority.indexOf(b);
  if (ia !== -1 && ib !== -1) return ia - ib;
  if (ia !== -1) return -1;
  if (ib !== -1) return 1;
  return a.localeCompare(b);
});

const sources = {};
for (const href of sortedHrefs) {
  const fullPath = resolve(guideDir, href);
  if (!existsSync(fullPath)) {
    throw new Error(`ไม่พบไฟล์ต้นทาง: ${href} (${fullPath})`);
  }
  const raw = readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n');
  const displayPath = href.replace(/^\.\.\//, '');
  const { chapter, groupLabel } = classifyGroup(href);
  sources[href] = {
    href,
    path: displayPath,
    chapter,
    groupLabel,
    lang: detectLanguage(href),
    description: fileDescriptions[href] || displayPath,
    content: raw
  };
}

const banner = '// ไฟล์รวมซอร์สโค้ดต้นฉบับสำหรับเปิดอ่านในหน้าเว็บทันที (อัปเดตอัตโนมัติด้วย node sync-sources.mjs)\n';
const payload = `${banner}window.CSS233_SOURCES = ${JSON.stringify(sources, null, 2)};\n`;
writeFileSync(join(guideDir, 'sources.js'), payload, 'utf8');
console.log(`สร้าง sources.js สำเร็จ: รวม ${sortedHrefs.length} ไฟล์ (${Buffer.byteLength(payload, 'utf8')} bytes)`);
