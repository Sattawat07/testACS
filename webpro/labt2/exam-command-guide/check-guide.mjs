import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const guideDir = fileURLToPath(new URL('./', import.meta.url));
const srcDir = resolve(guideDir, '../src');
const indexPath = join(guideDir, 'index.html');
const sandbox = { window: {} };
runInNewContext(readFileSync(join(guideDir, 'catalog.js'), 'utf8'), sandbox);
const catalog = sandbox.window.CSS233_CATALOG;
const validKinds = new Set(['runnable', 'external', 'excerpt', 'command', 'sql', 'config', 'plan']);

assert(Array.isArray(catalog) && catalog.length > 0, 'ไม่พบรายการคำสั่ง');
const ids = new Set();
let exampleCount = 0;
let runnableCount = 0;

for (const command of catalog) {
  assert.match(command.id, /^0[6-9]-\d{2}$/, `ID ไม่ถูกต้อง: ${command.id}`);
  assert(!ids.has(command.id), `ID ซ้ำ: ${command.id}`);
  ids.add(command.id);
  for (const field of ['chapter', 'group', 'name', 'meaning', 'when', 'how', 'inputOutput', 'pitfall']) {
    assert.equal(typeof command[field], 'string', `${command.id}: ไม่มี ${field}`);
    assert(command[field].trim(), `${command.id}: ${field} ว่าง`);
  }
  assert(command.origin?.file && command.origin?.before && command.origin?.href, `${command.id}: ที่มาไม่ครบ`);
  assert(existsSync(resolve(guideDir, command.origin.href)), `${command.id}: ไม่พบไฟล์ต้นทาง ${command.origin.href}`);
  assert(Array.isArray(command.examples) && command.examples.length >= 2, `${command.id}: ต้องมีตัวอย่างอย่างน้อยสองแบบ`);

  for (const example of command.examples) {
    exampleCount += 1;
    assert(validKinds.has(example.kind), `${command.id}: ชนิดตัวอย่างไม่ถูกต้อง`);
    assert(example.label && example.code && example.expected, `${command.id}: ตัวอย่างไม่ครบ`);
    assert(!/\/\*\s*(?:\.\.\.|assert)\s*\*\//.test(example.code), `${command.id}: ยังมี placeholder`);
    if (['runnable', 'external', 'config'].includes(example.kind)) {
      const syntax = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: example.code, encoding: 'utf8' });
      assert.equal(syntax.status, 0, `${command.id}: syntax ผิด\n${syntax.stderr}`);
    }
    if (example.kind === 'runnable') runnableCount += 1;
  }
}

const index = readFileSync(indexPath, 'utf8');
runInNewContext(readFileSync(join(guideDir, 'sources.js'), 'utf8'), sandbox);
const bundledSources = sandbox.window.CSS233_SOURCES || {};
const pageAssets = new Set(['styles.css', 'catalog.js', 'sources.js', 'app.js']);

for (const command of catalog) {
  assert(bundledSources[command.origin.href]?.content, `${command.id}: ยังไม่รวมโค้ด ${command.origin.href} ใน sources.js`);
}
for (const [, ref] of index.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  if (ref.startsWith('#') || /^https?:\/\//.test(ref)) continue;
  assert(existsSync(resolve(guideDir, ref)), `ลิงก์ในหน้าเว็บไม่พบไฟล์: ${ref}`);
  if (!pageAssets.has(ref)) {
    assert(bundledSources[ref]?.content, `ลิงก์ไฟล์ ${ref} ยังไม่ถูกรวมใน sources.js`);
  }
}

const scenarios = [...index.matchAll(/<pre data-verify="(api|e2e|external|command)"><code>([\s\S]*?)<\/code><\/pre>/g)].map(([, kind, encoded]) => ({
  kind,
  code: encoded.replaceAll('&gt;', '>').replaceAll('&lt;', '<').replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
}));
assert.equal(scenarios.length, 8, 'ตัวอย่างสถานการณ์ที่มีโค้ดต้องมีป้ายกำกับครบแปดรายการ');
for (const scenario of scenarios) {
  if (scenario.kind === 'command') continue;
  const syntax = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: scenario.code, encoding: 'utf8' });
  assert.equal(syntax.status, 0, `ตัวอย่างสถานการณ์ syntax ผิด\n${syntax.stderr}`);
  if (scenario.kind !== 'external') runnableCount += 1;
}

console.log(`ตรวจโครงข้อมูลผ่าน: ${catalog.length} คำสั่ง, ${exampleCount} ตัวอย่างในคลัง, ${scenarios.length} โจทย์สถานการณ์ที่มีโค้ด, ${runnableCount} ไฟล์ test ที่ระบุว่ารันได้`);

if (!process.argv.includes('--examples')) process.exit(0);

assert(existsSync(join(srcDir, 'node_modules', 'vitest', 'vitest.mjs')), 'ต้องรัน npm install ใน labt2/src ก่อน');
assert(existsSync(join(srcDir, 'node_modules', '@playwright', 'test', 'cli.js')), 'ต้องติดตั้ง @playwright/test ใน labt2/src ก่อน');

const token = randomBytes(4).toString('hex');
const generated = [];
let unitCount = 0;
let apiCount = 0;
let e2eCount = 0;

function createGenerated(name, content) {
  const path = join(srcDir, name);
  assert(!existsSync(path), `ไฟล์ชั่วคราวมีอยู่แล้ว: ${name}`);
  writeFileSync(path, content, 'utf8');
  generated.push(path);
  return name;
}

function run(command, args) {
  const result = spawnSync(command, args, { cwd: srcDir, stdio: 'inherit', windowsHide: true });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

try {
  for (const command of catalog) {
    command.examples.forEach((example, index) => {
      if (example.kind !== 'runnable') return;
      const prefix = `__guide_${token}`;
      const label = command.id.replace('-', '_') + '_' + (index + 1);
      if (example.code.includes("from 'vitest'")) {
        createGenerated(`${prefix}_unit_${label}.test.js`, example.code + '\n');
        unitCount += 1;
      } else {
        assert(example.code.includes("from '@playwright/test'"), `${command.id}: ไม่รู้จัก test runner`);
        const type = /async\s*\(\{\s*page\b/.test(example.code) ? 'e2e' : 'api';
        createGenerated(`${prefix}_${type}_${label}.spec.js`, example.code + '\n');
        if (type === 'e2e') e2eCount += 1;
        else apiCount += 1;
      }
    });
  }
  scenarios.forEach((scenario, index) => {
    if (scenario.kind !== 'api' && scenario.kind !== 'e2e') return;
    createGenerated(`__guide_${token}_${scenario.kind}_scenario_${index + 1}.spec.js`, scenario.code + '\n');
    if (scenario.kind === 'api') apiCount += 1;
    else e2eCount += 1;
  });

  const unitConfig = createGenerated(`__guide_${token}_vitest.config.js`, `import { defineConfig } from 'vitest/config';\nexport default defineConfig({ test:{ include:['__guide_${token}_unit_*.test.js'], environment:'node' } });\n`);
  const playwrightConfig = createGenerated(`__guide_${token}_playwright.config.js`, `import { defineConfig, devices } from '@playwright/test';\nexport default defineConfig({\n  testDir:'.', workers:1, fullyParallel:false,\n  use:{ baseURL:'http://127.0.0.1:4173', trace:'retain-on-failure' },\n  projects:[\n    { name:'api', testMatch:'__guide_${token}_api_*.spec.js' },\n    { name:'chromium', testMatch:'__guide_${token}_e2e_*.spec.js', use:{ ...devices['Desktop Chrome'], ...(process.env.PLAYWRIGHT_USE_CHROME === '1' ? { channel:'chrome' } : {}) } }\n  ],\n  webServer:{ command:'node 03-express-booking-api.js', url:'http://127.0.0.1:4173/api/health', env:{ NODE_ENV:'test', PORT:'4173' }, reuseExistingServer:process.env.EXTERNAL_SERVER === '1' }\n});\n`);

  console.log(`รันตัวอย่าง Unit ${unitCount}, API ${apiCount}, E2E ${e2eCount} รายการ`);
  const unitStatus = unitCount ? run(process.execPath, [join(srcDir, 'node_modules', 'vitest', 'vitest.mjs'), 'run', '--config', unitConfig]) : 0;
  const playwrightStatus = apiCount + e2eCount ? run(process.execPath, ['run-playwright-tests.js', 'guide', playwrightConfig]) : 0;
  assert.equal(unitStatus, 0, 'ตัวอย่าง Unit บางรายการไม่ผ่าน');
  assert.equal(playwrightStatus, 0, 'ตัวอย่าง API/E2E บางรายการไม่ผ่าน');
  console.log('ตัวอย่างที่ระบุว่ารันได้ผ่านทั้งหมด');
} finally {
  for (const path of generated) if (existsSync(path)) unlinkSync(path);
}
