// บท 9: กำหนดให้ Vitest รันเฉพาะไฟล์ unit test ไม่ปนกับ Playwright
import { defineConfig } from 'vitest/config'; // โหลดฟังก์ชันสร้าง config ของ Vitest
export default defineConfig({ test: { include: ['06-unit-tests.test.js'], environment: 'node' } }); // เลือกไฟล์และ environment
