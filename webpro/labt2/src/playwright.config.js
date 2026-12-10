// บท 9: ให้ Playwright เปิด server ทดสอบและใช้ worker เดียวเพราะ store อยู่ใน memory ร่วมกัน
import { defineConfig, devices } from '@playwright/test'; // โหลด config และค่าจำลอง browser
const useInstalledChrome = process.env.PLAYWRIGHT_USE_CHROME === '1'; // ใช้ Chrome ที่ติดตั้งในเครื่องเมื่อกำหนดค่า 1
export default defineConfig({ // เริ่มสร้าง Playwright config
  testDir: '.', // ค้นหา test ใน labt2
  testMatch: ['07-api-tests.spec.js', '07-e2e-tests.spec.js'], // เลือกเฉพาะ API และ E2E
  fullyParallel: false, // ไม่รัน test ที่ใช้ store เดียวกันพร้อมกัน
  workers: 1, // ใช้ worker เดียวเพื่อป้องกัน reset ชนกัน
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure' }, // URL และ trace เมื่อ test ล้ม
  projects: [{ name: 'api', testMatch: '07-api-tests.spec.js' }, { name: 'chromium', testMatch: '07-e2e-tests.spec.js', use: { ...devices['Desktop Chrome'], ...(useInstalledChrome ? { channel: 'chrome' } : {}) } }], // แยกไฟล์และเลือก browser ตามสภาพแวดล้อม
  webServer: { command: 'node 03-express-booking-api.js', url: 'http://127.0.0.1:4173/api/health', env: { NODE_ENV: 'test', PORT: '4173' }, reuseExistingServer: process.env.EXTERNAL_SERVER === '1', timeout: 30000 } // ใช้ server ภายนอกได้เมื่อทดสอบในสภาพแวดล้อมที่ต้องควบคุม process เอง
}); // จบ config
