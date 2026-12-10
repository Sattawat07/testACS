// ข้อมูลแต่ละคำสั่งอยู่ใน object เดียว ใช้ id คงที่เมื่อต้องแก้หรือเพิ่มรายการ
window.CSS233_CATALOG = [
  {
    "id": "06-01",
    "chapter": "6",
    "group": "Terminal",
    "name": "node --version / npm --version",
    "meaning": "ตรวจว่าเครื่องมี Node.js และ npm รุ่นใดก่อนเริ่มงาน",
    "when": "ก่อนสร้างโปรเจกต์หรือเมื่อคำสั่งไม่รู้จัก node",
    "how": "node อ่านไฟล์ JavaScript เพื่อรันโปรแกรม ส่วน npm จัดการแพ็กเกจและ script ของโปรเจกต์ คำสั่ง --version ใช้ตรวจเครื่องก่อนเริ่ม ไม่ได้ติดตั้งอะไร",
    "inputOutput": "ผลเป็นเลขเวอร์ชัน เช่น v22.x และ 10.x ถ้าเครื่องแจ้งว่าไม่รู้จักคำสั่ง ให้ตรวจการติดตั้ง Node.js และ PATH ก่อนแก้โค้ด",
    "pitfall": "เวอร์ชันที่ติดตั้งอาจไม่ตรงกับที่โจทย์หรือแพ็กเกจต้องใช้",
    "source": "",
    "origin": {
      "file": "Terminal · Lab6",
      "href": "../Lab6/package.json",
      "before": "เปิด Terminal ที่โฟลเดอร์ labt2/Lab6 ก่อนพิมพ์คำสั่ง; ยังไม่ต้องเปิด server"
    },
    "examples": [
      {
        "label": "ตรวจเวอร์ชัน",
        "kind": "command",
        "code": "node --version\nnpm --version",
        "expected": "เห็นเวอร์ชัน Node.js และ npm สองบรรทัด ใช้ตรวจว่าเครื่องพร้อม"
      },
      {
        "label": "ตรวจ syntax โดยไม่รัน server",
        "kind": "command",
        "code": "node --check app.js",
        "expected": "node --check รายงาน syntax error ถ้ามี; ถ้าถูกต้องมักไม่มีข้อความและ exit code เป็น 0"
      }
    ]
  },
  {
    "id": "06-02",
    "chapter": "6",
    "group": "Terminal",
    "name": "npm init -y / npm install",
    "meaning": "สร้าง package.json และติดตั้งแพ็กเกจที่โค้ด import หรือ require",
    "when": "เริ่ม Lab ใหม่หรือเจอ Cannot find module",
    "how": "npm init -y สร้าง package.json ด้วยค่าเริ่มต้น; npm install ชื่อแพ็กเกจ เพิ่ม dependency และไฟล์ lock ส่วน -D ใช้กับเครื่องมือที่ต้องใช้ตอนพัฒนา",
    "inputOutput": "ดู dependencies และ scripts ใน package.json หลังติดตั้ง หากย้ายงานไปเครื่องอื่น ใช้ npm install ในโฟลเดอร์โปรเจกต์เพื่อสร้าง node_modules ใหม่",
    "pitfall": "รันคำสั่งในโฟลเดอร์ที่มี package.json; อย่า commit node_modules",
    "source": "",
    "origin": {
      "file": "Terminal · Lab6",
      "href": "../Lab6/package.json",
      "before": "เปิด Terminal ในโฟลเดอร์โปรเจกต์; npm init สร้าง package.json ที่ใช้บันทึก dependency"
    },
    "examples": [
      {
        "label": "เริ่ม Express แบบ Lab6",
        "kind": "command",
        "code": "npm init -y\nnpm install express",
        "expected": "หลังติดตั้ง Express จะเห็นชื่อ express ใน dependencies ของ package.json"
      },
      {
        "label": "เพิ่มเครื่องมือที่ใช้ในบท 7–9",
        "kind": "command",
        "code": "npm install pg\nnpm install -D vitest @playwright/test",
        "expected": "pg อยู่ใน dependencies ส่วน Vitest และ Playwright อยู่ใน devDependencies ของโปรเจกต์ที่ติดตั้ง"
      }
    ]
  },
  {
    "id": "06-03",
    "chapter": "6",
    "group": "Terminal",
    "name": "node app.js / npm run start",
    "meaning": "เริ่ม server ด้วยไฟล์หลักหรือ script ใน package.json",
    "when": "เมื่อจะลอง endpoint จาก browser หรือ API client",
    "how": "node app.js สั่ง Node รันไฟล์ app.js ตรง ๆ; npm run start อ่านคำสั่งจาก scripts.start ใน package.json แล้วรันแทนเรา",
    "inputOutput": "ผลคือ process ของ server ทำงานค้างไว้รอ request เปิด URL ที่ port เดียวกับ app.listen(); ถ้า terminal แสดง error ให้แก้ error นั้นก่อนเปิดเว็บ",
    "pitfall": "server ต้องยังทำงานอยู่ และ port ต้องตรงกับ URL ที่เรียก",
    "source": "",
    "origin": {
      "file": "Terminal · Lab6/app.js",
      "href": "../Lab6/app.js",
      "before": "Lab6/app.js เป็นไฟล์ server; ตรวจว่าติดตั้งแพ็กเกจแล้วและดู port ที่ app.listen() ใช้; package.json ของ Lab6 เดิมยังไม่มี start script"
    },
    "examples": [
      {
        "label": "Lab6",
        "kind": "command",
        "code": "node app.js\n# เปิด http://localhost:3000",
        "expected": "server เริ่มทำงานและเปิด URL ตาม port ในโค้ด; Ctrl+C ใช้หยุด"
      },
      {
        "label": "เพิ่ม start script แล้วรัน",
        "kind": "command",
        "code": "cd labt2/Lab6\nnpm pkg set scripts.start=\"node app.js\"\nnpm run start",
        "expected": "npm pkg set เพิ่ม scripts.start=\"node app.js\" ใน package.json แล้ว npm run start จึงเรียกไฟล์เดียวกันได้"
      }
    ]
  },
  {
    "id": "06-04",
    "chapter": "6",
    "group": "Modules",
    "name": "require() กับ import",
    "meaning": "โหลดโมดูลเข้ามาใช้; Lab6 ใช้ CommonJS ส่วน Lab7–8 ใช้ ES modules",
    "when": "ก่อนคัดลอกตัวอย่างข้าม Lab",
    "how": "require เป็นรูปแบบ CommonJS; import เป็น ES modules ทั้งคู่ดึงค่าที่โมดูล export มาให้ไฟล์ปัจจุบันใช้ รูปแบบที่ใช้ขึ้นกับการตั้งค่าโปรเจกต์",
    "inputOutput": "require() คืนค่าที่ module.exports ส่งออก ส่วน import ใช้ชื่อ default หรือ named export ให้ตรงไฟล์ต้นทาง ตรวจ package.json ว่ามี type: module หรือไม่",
    "pitfall": "อย่าผสม require กับ import โดยไม่ดู \"type\": \"module\" ใน package.json",
    "source": "",
    "origin": {
      "file": "Lab6/app.js → Lab7/src/server.js",
      "href": "../Lab6/app.js",
      "before": "สองตัวอย่างมาจากคนละโปรเจกต์: Lab6 ใช้ CommonJS; Lab7 ตั้ง type: module ใน package.json"
    },
    "examples": [
      {
        "label": "CommonJS ใน Lab6",
        "kind": "excerpt",
        "code": "const express = require('express');",
        "expected": "ตัวแปร express ได้จากแพ็กเกจ express และนำไปเรียก express() เพื่อสร้าง app"
      },
      {
        "label": "ES modules ใน Lab7",
        "kind": "excerpt",
        "code": "import express from 'express';\nimport { pool } from './db.js';",
        "expected": "ตัวแปร pool มาจาก named export ใน ./db.js; พาธนี้อ้างจากไฟล์ server.js"
      }
    ]
  },
  {
    "id": "06-05",
    "chapter": "6",
    "group": "Express",
    "name": "express() / app.listen()",
    "meaning": "สร้างแอป Express และเปิด port เพื่อรอ HTTP request",
    "when": "เริ่ม backend API",
    "how": "express() สร้าง application object ที่เก็บ middleware และ routes; app.listen(port) เปิด HTTP server ให้รับคำขอจาก browser หรือ test",
    "inputOutput": "ส่งเลข port ให้ listen เช่น 3000 ค่าที่คืนคือ server object ส่วน callback จะทำงานเมื่อเริ่มฟัง port แล้ว; ถ้า port ถูกใช้จะเกิด error",
    "pitfall": "ถ้าปิด terminal ที่รัน server แล้ว browser จะเชื่อมต่อไม่ได้",
    "source": "https://expressjs.com/en/guide/routing.html",
    "origin": {
      "file": "Lab6/app.js · ฝั่ง server",
      "href": "../Lab6/app.js",
      "before": "ก่อนตัวอย่างให้โหลด express ด้วย require(\"express\") หรือ import express from \"express\" แล้วจึงสร้าง const app = express()"
    },
    "examples": [
      {
        "label": "สร้างแอป",
        "kind": "excerpt",
        "code": "const express = require('express');\nconst app = express();\napp.listen(3000, () => console.log('ready'));",
        "expected": "app.listen เปิด port 3000 และ callback แจ้งว่า server พร้อมรับ request"
      },
      {
        "label": "อ่าน port จาก environment",
        "kind": "excerpt",
        "code": "const express = require('express');\nconst app = express();\nconst port = Number(process.env.PORT || 3000);\napp.listen(port);",
        "expected": "process.env.PORT เป็นค่า environment; ถ้าไม่มีให้ใช้ 3000 แล้วส่ง port ให้ app.listen"
      }
    ]
  },
  {
    "id": "06-06",
    "chapter": "6",
    "group": "Middleware",
    "name": "express.json() / express.urlencoded()",
    "meaning": "แปลง JSON หรือ HTML form body ให้ route อ่านผ่าน req.body",
    "when": "ก่อน route ที่รับ POST/PUT หรือฟอร์ม login",
    "how": "middleware ทำงานตามลำดับที่ app.use() ประกาศ express.json() อ่าน body ที่ส่งเป็น JSON; express.urlencoded() อ่าน body แบบฟอร์ม",
    "inputOutput": "เมื่อแปลงสำเร็จข้อมูลอยู่ใน req.body ถ้า Content-Type ไม่ตรงหรือไม่ได้ติดตั้ง middleware ก่อน route ค่าอาจว่างหรือ undefined",
    "pitfall": "ต้องติดตั้ง middleware ก่อน route; JSON กับ form URL-encoded ใช้คนละตัว",
    "source": "https://expressjs.com/en/guide/using-middleware.html",
    "origin": {
      "file": "Lab6/app.js และ Lab8/server.js",
      "href": "../Lab6/app.js",
      "before": "ตัวอย่างอยู่หลัง const app = express() และต้องวาง app.use() ก่อน route ที่อ่าน req.body"
    },
    "examples": [
      {
        "label": "รับ JSON จาก fetch",
        "kind": "excerpt",
        "code": "app.use(express.json());\n// req.body.title อ่านได้หลัง middleware นี้",
        "expected": "คำขอ JSON จาก fetch ถูกแปลงให้ handler อ่าน req.body.title ได้"
      },
      {
        "label": "รับฟอร์มจาก Lab8",
        "kind": "excerpt",
        "code": "app.use(express.urlencoded({ extended: false }));\n// req.body.username มาจาก form POST",
        "expected": "ฟอร์ม HTML ส่งแบบ URL-encoded; Lab8 จึงต้องเปิด express.urlencoded ก่อน POST /login"
      }
    ]
  },
  {
    "id": "06-07",
    "chapter": "6",
    "group": "Express",
    "name": "express.static() / res.sendFile()",
    "meaning": "เสิร์ฟไฟล์ HTML, CSS, JS หรือส่งไฟล์ HTML เฉพาะ route",
    "when": "เว็บมีหน้าที่ browser ต้องเปิด",
    "how": "express.static(folder) ให้ Express หาชื่อไฟล์ในโฟลเดอร์นั้นอัตโนมัติ; res.sendFile(path) ส่งไฟล์ที่ระบุใน route นั้น",
    "inputOutput": "static รับพาธโฟลเดอร์ ส่วน sendFile รับพาธไฟล์จริง หาก URL ไม่มีไฟล์หรือพาธผิด จะได้ 404; CSS และ JS ต้องอ้าง URL ให้ตรง",
    "pitfall": "พาธของไฟล์ต้องตรงกับโฟลเดอร์จริง และ static middleware อาจตอบ route ก่อน route ที่อยู่ถัดไป",
    "source": "https://expressjs.com/en/guide/using-middleware.html",
    "origin": {
      "file": "Lab6/app.js · ฝั่ง server",
      "href": "../Lab6/app.js",
      "before": "app เป็น Express application; พาธ public และ front เป็นโฟลเดอร์หน้าเว็บ ตัวอย่าง sendFile ใช้ ES modules จึงอ้างตำแหน่งไฟล์ด้วยพาธที่ถูกต้อง"
    },
    "examples": [
      {
        "label": "ไฟล์ public ทั้งโฟลเดอร์",
        "kind": "excerpt",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.static('public'));",
        "expected": "เมื่อเปิด /index.html Express จะหาจากโฟลเดอร์ public"
      },
      {
        "label": "ส่งหน้า login เฉพาะ path",
        "kind": "excerpt",
        "code": "import express from 'express';\nimport { fileURLToPath } from 'node:url';\nconst app = express();\nconst loginPage = fileURLToPath(new URL('./front/index.html', import.meta.url));\napp.get('/login', (_req, res) => res.sendFile(loginPage));",
        "expected": "เมื่อ GET /login handler ส่งไฟล์ HTML ที่ระบุ; ถ้าพาธผิดจะเกิด error"
      }
    ]
  },
  {
    "id": "06-08",
    "chapter": "6",
    "group": "Routes",
    "name": "app.get() / app.post()",
    "meaning": "กำหนด handler สำหรับอ่านและสร้าง resource ตาม method + path",
    "when": "ทำ Books API แบบ Lab6 หรือ Course API แบบ Lab7",
    "how": "app.get(path, handler) จับคำขอ GET; app.post จับ POST ไปยัง path เดียวกันได้แต่เป็นคนละ route handler ได้ req เพื่ออ่านคำขอและ res เพื่อตอบ",
    "inputOutput": "เช่น GET /books ส่งรายการ ส่วน POST /books อ่าน req.body แล้วสร้างรายการ ควรตรวจ input ก่อนเปลี่ยนข้อมูลและส่ง status 201 เมื่อสร้างสำเร็จ",
    "pitfall": "GET ไม่ควรสร้างข้อมูล; POST ที่สร้างสำเร็จควรตอบ 201",
    "source": "https://expressjs.com/en/guide/routing.html",
    "origin": {
      "file": "Lab6/app.js · Books API",
      "href": "../Lab6/app.js",
      "before": "ใน Lab6 มี const books เป็น array เก็บข้อมูล และ app เป็น Express application; req/res เป็น parameter ที่ Express ส่งให้ callback"
    },
    "examples": [
      {
        "label": "อ่านหนังสือ",
        "kind": "excerpt",
        "code": "const books = [{ id: 1, title: 'DSA' }];\napp.get('/books', (_req, res) => res.json(books));",
        "expected": "GET /books คืน JSON array ที่อยู่ใน books โดยไม่สร้างรายการใหม่"
      },
      {
        "label": "สร้างหนังสือ",
        "kind": "excerpt",
        "code": "let bookId = 2;\nconst books = [{ id: 1, title: 'DSA' }];\napp.use(express.json());\napp.post('/books', (req, res) => {\n  const title = req.body?.title;\n  if (typeof title !== 'string' || !title.trim()) return res.status(400).json({ error: 'Title required' });\n  const book = { id: bookId++, title: title.trim() };\n  books.push(book);\n  return res.status(201).json(book);\n});",
        "expected": "POST อ่าน req.body.title; เมื่อถูกต้องเพิ่มข้อมูลและตอบ 201 พร้อมหนังสือใหม่"
      }
    ]
  },
  {
    "id": "06-09",
    "chapter": "6",
    "group": "Routes",
    "name": "app.put() / app.delete()",
    "meaning": "กำหนด handler สำหรับแทนข้อมูลรายการหนึ่งและลบรายการหนึ่ง",
    "when": "โจทย์ CRUD ที่มี ID ใน URL",
    "how": "app.put ใช้แทนข้อมูลของ resource ที่ระบุ; app.delete ใช้ลบ resource โดยปกติ path มี :id เพื่อบอกว่าทำกับรายการไหน",
    "inputOutput": "อ่าน ID จาก req.params ตรวจว่ามีรายการนั้นจริง แล้วจึงแก้หรือลบ ถ้าไม่พบควรตอบ 404; 204 หมายถึงสำเร็จโดยไม่มี response body",
    "pitfall": "ตรวจ ID และกรณีไม่พบ; DELETE ตอบ 204 แล้วห้ามส่ง body",
    "source": "https://expressjs.com/en/guide/routing.html",
    "origin": {
      "file": "Lab7/src/server.js · CRUD",
      "href": "../Lab7/src/server.js",
      "before": "ตัวอย่างอยู่ใน Express route: app และ req/res มาจาก Express; :id ใน URL กลายเป็น req.params.id; ถ้าต่อฐานข้อมูลใช้ pool จาก db.js"
    },
    "examples": [
      {
        "label": "แก้ตาม ID",
        "kind": "excerpt",
        "code": "app.put('/api/courses/:id', async (req, res) => {\n  const id = Number(req.params.id);\n  const { name, credits } = req.body ?? {};\n  if (!Number.isSafeInteger(id) || id <= 0 || typeof name !== 'string' || !name.trim() || !Number.isInteger(credits) || credits < 1 || credits > 6) return res.status(400).json({ error: 'Invalid data' });\n  const result = await pool.query('UPDATE courses SET name=$1, credits=$2 WHERE id=$3 RETURNING id, name, credits', [name.trim(), credits, id]);\n  if (!result.rows.length) return res.status(404).json({ error: 'Not found' });\n  return res.json(result.rows[0]);\n});",
        "expected": "PUT ที่ ID มีอยู่ควรตอบข้อมูลที่แก้; ID ไม่ถูกต้องตอบ 400 และไม่พบตอบ 404"
      },
      {
        "label": "ลบตาม ID",
        "kind": "excerpt",
        "code": "app.delete('/api/courses/:id', async (req, res) => {\n  const id = Number(req.params.id);\n  if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID' });\n  const result = await pool.query('DELETE FROM courses WHERE id=$1', [id]);\n  if (!result.rowCount) return res.status(404).json({ error: 'Not found' });\n  return res.status(204).send();\n});",
        "expected": "DELETE ลบเฉพาะ ID ที่ตรวจแล้ว; 204 ไม่มี response body และ ID ไม่พบควรได้ 404"
      }
    ]
  },
  {
    "id": "06-10",
    "chapter": "6",
    "group": "Request",
    "name": "req.params / req.query / req.body",
    "meaning": "อ่านค่าจาก path, query string และ body ซึ่งมีหน้าที่ต่างกัน",
    "when": "แปลโจทย์ให้รู้ว่าค่าถูกส่งมาทางไหน",
    "how": "req.params อ่านส่วนที่อยู่ใน path เช่น :id; req.query อ่านส่วนหลัง ?; req.body อ่านข้อมูลที่ส่งใน request body",
    "inputOutput": "GET /items/7?sort=asc ให้ params.id เป็น \"7\" และ query.sort เป็น \"asc\" ส่วน body ใช้กับ POST/PUT เป็นต้น อย่าเชื่อชนิดข้อมูลจาก client โดยไม่ validate",
    "pitfall": "ค่าจาก params/query มักเป็น string และต้องตรวจชนิด/รูปแบบก่อนใช้",
    "source": "",
    "origin": {
      "file": "Lab7/src/server.js · request",
      "href": "../Lab7/src/server.js",
      "before": "req เป็น parameter ของ route callback: :id มาจาก path, ?detail=true มาจาก query, body มาจาก JSON middleware"
    },
    "examples": [
      {
        "label": "Path กับ query",
        "kind": "excerpt",
        "code": "// GET /api/courses/7?detail=true\nreq.params.id;     // '7'\nreq.query.detail;  // 'true'",
        "expected": "ค่าจาก path/query เป็น string เช่น \"7\" และ \"true\" ต้องแปลง/ตรวจชนิดก่อนใช้"
      },
      {
        "label": "JSON body",
        "kind": "excerpt",
        "code": "// POST /api/courses { name:'Web', credits:3 }\nreq.body?.name;\nreq.body?.credits;",
        "expected": "req.body เป็น object ที่ client ส่งมา; ก่อนบันทึกต้องตรวจ name และ credits"
      }
    ]
  },
  {
    "id": "06-11",
    "chapter": "6",
    "group": "Response",
    "name": "res.status() / res.json() / res.send()",
    "meaning": "กำหนด HTTP status และส่ง JSON หรือข้อความกลับ client",
    "when": "ตอบผลสำเร็จ, validation error หรือไม่พบข้อมูล",
    "how": "res.status(code) ตั้งรหัส HTTP แล้ว chain กับ res.json(data) หรือ res.send(data) เพื่อส่งผลเพียงครั้งเดียว",
    "inputOutput": "201 คือสร้างสำเร็จ, 400 คือข้อมูลคำขอผิด, 404 คือไม่พบ, 500 คือฝั่ง server มีปัญหา ใช้ return เมื่อส่ง error เพื่อหยุด handler ไม่ให้ตอบซ้ำ",
    "pitfall": "หลังตอบ error ให้ return เพื่อไม่ให้โค้ดไหลไปตอบซ้ำหรือบันทึกต่อ",
    "source": "https://expressjs.com/en/guide/routing.html",
    "origin": {
      "file": "Lab6/app.js · response",
      "href": "../Lab6/app.js",
      "before": "app มาจาก express(); req/res เป็น parameter ของ route callback; ตัวอย่างแรกเป็น POST และตัวอย่างที่สองเพิ่ม DELETE ให้เห็น res.send() กับ 204"
    },
    "examples": [
      {
        "label": "สร้างสำเร็จ",
        "kind": "excerpt",
        "code": "const books = [];\nlet bookId = 1;\napp.post('/books', (req, res) => {\n  const title = req.body?.title;\n  if (typeof title !== 'string' || !title.trim()) return res.status(400).json({ error:'Title required' });\n  const book = { id:bookId++, title:title.trim() };\n  books.push(book);\n  return res.status(201).json(book);\n});",
        "expected": "status 201 กับ JSON body บอก client ว่าสร้างสำเร็จ; ถ้า title ว่างได้ 400"
      },
      {
        "label": "ลบสำเร็จไม่มี body",
        "kind": "excerpt",
        "code": "const books = [{ id:7, title:'DSA' }];\napp.delete('/books/:id', (req, res) => {\n  const index = books.findIndex((book) => book.id === Number(req.params.id));\n  if (index < 0) return res.status(404).json({ error:'Not found' });\n  books.splice(index, 1);\n  return res.status(204).send();\n});",
        "expected": "DELETE ลบหนังสือที่พบแล้วตอบ 204 โดยไม่มี body; ถ้าไม่พบตอบ 404"
      }
    ]
  },
  {
    "id": "06-12",
    "chapter": "6",
    "group": "Frontend",
    "name": "fetch() / response.ok / response.json()",
    "meaning": "ส่ง HTTP request จาก browser ตรวจ status แล้วอ่าน JSON",
    "when": "โหลดรายการหรือส่งฟอร์มผ่าน JavaScript",
    "how": "fetch(url, options) ส่ง HTTP จาก browser และคืน Promise ของ Response; response.ok เป็น true เมื่อ status อยู่ช่วง 200–299; response.json() แปลง JSON body เป็น JavaScript",
    "inputOutput": "ใช้ await ทั้งตอน fetch และ json() ถ้า 400/500 ต้องตรวจ status เองเพราะ fetch ยัง resolve; ถ้า 204 ห้ามอ่าน JSON เพราะไม่มี body",
    "pitfall": "fetch ไม่ reject เพียงเพราะตอบ 400/500; response 204 ไม่มี JSON body",
    "source": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
    "origin": {
      "file": "Lab6/public/index.html · browser",
      "href": "../Lab6/public/index.html",
      "before": "fetch เป็น API ของ browser; /books คือ route ที่ Lab6/app.js เปิดไว้; ต้องเปิดหน้าเว็บผ่าน server เดียวกัน"
    },
    "examples": [
      {
        "label": "GET แบบ Lab6",
        "kind": "excerpt",
        "code": "const response = await fetch('/books');\nif (!response.ok) throw new Error('Cannot load books');\nconst books = await response.json();",
        "expected": "response.ok ตรวจช่วง 2xx; response.json() ให้ array หนังสือที่นำไปแสดงบนหน้า"
      },
      {
        "label": "POST JSON",
        "kind": "excerpt",
        "code": "const response = await fetch('/books', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ title: 'DSA' })\n});",
        "expected": "POST ส่ง JSON ที่มี title ไป server; response ที่คืนควรตรวจ status แล้วจึงอ่าน body"
      }
    ]
  },
  {
    "id": "06-13",
    "chapter": "6",
    "group": "Frontend",
    "name": "querySelector() / addEventListener() / preventDefault()",
    "meaning": "เลือก element, ผูกเหตุการณ์ และหยุด form ไม่ให้เปลี่ยนหน้าเอง",
    "when": "ทำ frontend ที่เรียก API จากฟอร์ม",
    "how": "querySelector(selector) เลือก element ตัวแรก; addEventListener(event, callback) รัน callback เมื่อเกิดเหตุการณ์; preventDefault() ยกเลิกการทำงานปกติของ event",
    "inputOutput": "selector ใช้รูปแบบ CSS เช่น #book-form; callback รับ event; submit form โดยไม่ preventDefault จะโหลดหน้าใหม่ก่อน JavaScript จัดการผลได้",
    "pitfall": "ถ้า selector ไม่พบ element จะได้ null; ถ้าไม่ preventDefault form อาจ reload หน้า",
    "source": "",
    "origin": {
      "file": "src/demo.html + booking-demo.js · browser",
      "href": "../src/booking-demo.js",
      "before": "demo.html มี #booking-form และ #date จริง; form.elements อ่านค่าจากช่องที่มี name; /api/bookings เป็น route ของ 03-express-booking-api.js"
    },
    "examples": [
      {
        "label": "รับการส่งฟอร์มเดโมจองห้อง",
        "kind": "excerpt",
        "code": "const form = document.querySelector('#booking-form');\nform.addEventListener('submit', async (event) => {\n  event.preventDefault();\n  const booking = { room:form.elements.namedItem('room').value, date:form.elements.namedItem('date').value, start:form.elements.namedItem('start').value, end:form.elements.namedItem('end').value };\n  const response = await fetch('/api/bookings', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(booking) });\n  if (!response.ok) throw new Error('จองไม่สำเร็จ');\n});",
        "expected": "submit callback สร้าง booking จากฟอร์ม; preventDefault กันหน้า reload ก่อนส่ง POST"
      },
      {
        "label": "เปลี่ยนวันที่แล้วโหลดใหม่",
        "kind": "excerpt",
        "code": "const dateInput = document.querySelector('#date');\nconst count = document.querySelector('#booking-count');\nasync function loadBookings() {\n  const query = new URLSearchParams({ date:dateInput.value });\n  const response = await fetch(`/api/bookings?${query}`);\n  if (!response.ok) throw new Error('โหลดไม่สำเร็จ');\n  const data = await response.json();\n  count.textContent = `${data.bookings.length} รายการ`;\n}\ndateInput.addEventListener('change', loadBookings);",
        "expected": "change callback เรียก loadBookings ที่ประกาศไว้ก่อน แล้ว fetch GET รายการใหม่"
      }
    ]
  },
  {
    "id": "06-14",
    "chapter": "6",
    "group": "Frontend",
    "name": "textContent / createElement() / replaceChildren()",
    "meaning": "สร้างและอัปเดต DOM โดยแสดงข้อมูลเป็นข้อความ",
    "when": "แสดงข้อมูลจาก API หรือข้อความ error",
    "how": "createElement สร้าง DOM node; textContent ใส่ข้อความตามตัวอักษร; replaceChildren ลบลูกเดิมและใส่ลูกชุดใหม่",
    "inputOutput": "ใช้ข้อมูลที่ได้จาก API ใส่ li.textContent แล้ว append เข้า list ข้อความจากผู้ใช้จะแสดงเป็นข้อความ ไม่ถูกตีความเป็น HTML",
    "pitfall": "อย่าเอาข้อมูลผู้ใช้ต่อเข้า innerHTML โดยไม่จำเป็น",
    "source": "",
    "origin": {
      "file": "src/demo.html + booking-demo.js · browser",
      "href": "../src/booking-demo.js",
      "before": "#status และ #booking-list มีจริงใน demo.html; booking เป็น object ที่ประกาศในตัวอย่างก่อนใช้"
    },
    "examples": [
      {
        "label": "แสดงสถานะ",
        "kind": "excerpt",
        "code": "const statusBox = document.querySelector('#status');\nstatusBox.textContent = 'จองสำเร็จ: ห้อง A';",
        "expected": "textContent เปลี่ยนข้อความสถานะที่ผู้ใช้เห็น"
      },
      {
        "label": "สร้างรายการจอง",
        "kind": "excerpt",
        "code": "const list = document.querySelector('#booking-list');\nconst booking = { room:'A', start:'09:00', end:'10:00' };\nlist.replaceChildren();\nconst li = document.createElement('li');\nli.textContent = `ห้อง ${booking.room}: ${booking.start}–${booking.end}`;\nlist.append(li);",
        "expected": "replaceChildren ล้างรายการเก่า; createElement สร้าง li; append แสดงช่วงเวลาของ booking"
      }
    ]
  },
  {
    "id": "07-01",
    "chapter": "7",
    "group": "Configuration",
    "name": "process.env / Pool",
    "meaning": "อ่านค่าต่อฐานข้อมูลจาก environment แล้วใช้ connection pool",
    "when": "ทำ backend ที่เชื่อม PostgreSQL",
    "how": "process.env อ่าน environment variables จากระบบที่รัน backend; new Pool(...) สร้างตัวจัดการ connection ที่นำการเชื่อมต่อกลับมาใช้ซ้ำ",
    "inputOutput": "ส่ง config เช่น host, user, password, database, port ให้ Pool ค่าใน process.env เป็น string จึงแปลง port เป็น Number ก่อนใช้",
    "pitfall": "อย่าใส่รหัสผ่านฐานข้อมูลใน frontend หรือ commit .env; ต้องกำหนดค่าก่อนรัน",
    "source": "https://node-postgres.com/features/pooling",
    "origin": {
      "file": "Lab7/src/db.js · การเชื่อมต่อ",
      "href": "../Lab7/src/db.js",
      "before": "รัน backend โดยกำหนด DB_HOST, DB_NAME และค่าอื่นตาม db.js; import pg จากแพ็กเกจ pg"
    },
    "examples": [
      {
        "label": "สร้าง Pool",
        "kind": "excerpt",
        "code": "import pg from 'pg';\nconst { Pool } = pg;\nconst pool = new Pool({ host: process.env.DB_HOST, database: process.env.DB_NAME });",
        "expected": "new Pool ได้ object pool สำหรับส่ง SQL; ยังไม่ได้แปลว่ามีตาราง courses"
      },
      {
        "label": "port และค่าที่กำหนดเพิ่ม",
        "kind": "excerpt",
        "code": "import pg from 'pg';\nconst { Pool } = pg;\nconst pool = new Pool({ port: Number(process.env.DB_PORT || 5432), max: 10 });",
        "expected": "DB_PORT จาก environment เป็น string จึงแปลงเป็น Number; max คือจำนวน connection สูงสุดใน pool"
      }
    ]
  },
  {
    "id": "07-02",
    "chapter": "7",
    "group": "Database",
    "name": "await pool.query(sql, values)",
    "meaning": "ส่งคำสั่ง SQL ไป PostgreSQL ผ่าน pool และรอผลลัพธ์",
    "when": "อ่านหรือเปลี่ยนข้อมูลใน route แบบ async",
    "how": "pool.query(sql, values) ยืม connection จาก pool ส่ง SQL ไปฐานข้อมูล รอให้ประมวลผล แล้วคืน result; await ทำให้โค้ดรอผลจริง",
    "inputOutput": "sql เป็น string ส่วน values เป็น array ที่จับคู่กับ $1, $2; result มี rows และ rowCount หากฐานข้อมูลล้มหรือ SQL ผิด Promise จะ reject",
    "pitfall": "ถ้าลืม await จะได้ Promise ไม่ใช่ result; ต้องจับ query error",
    "source": "https://node-postgres.com/features/queries",
    "origin": {
      "file": "Lab7/src/server.js · route แบบ async",
      "href": "../Lab7/src/server.js",
      "before": "ก่อนใช้ pool.query ให้ import pool จาก ./db.js; ตัวอย่าง SELECT อยู่ใน async handler ที่มี req/res; id มาจาก req.params.id หลังตรวจ"
    },
    "examples": [
      {
        "label": "อ่านทั้งหมด",
        "kind": "excerpt",
        "code": "const result = await pool.query('SELECT id, name FROM courses ORDER BY id');\nreturn res.json(result.rows);",
        "expected": "result.rows เป็น array ของ courses และส่งเป็น JSON กลับไป"
      },
      {
        "label": "ค้นตาม ID",
        "kind": "excerpt",
        "code": "const result = await pool.query('SELECT * FROM courses WHERE id = $1', [id]);",
        "expected": "เมื่อค้น ID ที่มีอยู่ rows[0] คือรายวิชา; ถ้า rows ว่างให้ตอบ 404"
      }
    ]
  },
  {
    "id": "07-03",
    "chapter": "7",
    "group": "Database",
    "name": "$1, $2 กับ parameterized query",
    "meaning": "วาง placeholder ใน SQL แล้วส่งค่าแยกเป็น array เพื่อให้ input เป็นข้อมูล ไม่ใช่ SQL syntax",
    "when": "ทุกครั้งที่ query มีค่าจากผู้ใช้",
    "how": "$1, $2 เป็นตำแหน่งของค่าใน SQL โดยจับกับสมาชิกตัวที่ 1 และ 2 ใน values PostgreSQL จัดการค่าเป็นข้อมูล ไม่ตีความเป็นส่วนหนึ่งของคำสั่ง SQL",
    "inputOutput": "เช่น WHERE id = $1 กับ [7] หมายถึงค้น id 7 ลำดับ placeholder ต้องตรง array และใช้ placeholder แทนชื่อตารางหรือ column ไม่ได้",
    "pitfall": "placeholder ใช้แทนค่า ไม่ใช้แทนชื่อตารางหรือชื่อ column",
    "source": "https://node-postgres.com/features/queries",
    "origin": {
      "file": "Lab7/src/server.js · SQL",
      "href": "../Lab7/src/server.js",
      "before": "pool คือ pg Pool จาก db.js; name และ credits มาจาก req.body หลัง validate; SQL table courses มาจาก database/schema.sql"
    },
    "examples": [
      {
        "label": "ปลอดภัยกว่า string concatenation",
        "kind": "excerpt",
        "code": "await pool.query('SELECT * FROM courses WHERE name = $1', [name]);",
        "expected": "ค่า name ถูกส่งใน array และจับกับ $1 โดยไม่ต่อเป็น SQL string"
      },
      {
        "label": "หลายค่า",
        "kind": "excerpt",
        "code": "await pool.query('INSERT INTO courses (name, credits) VALUES ($1, $2)', [name, credits]);",
        "expected": "name จับกับ $1 และ credits จับกับ $2; INSERT เพิ่มหนึ่งแถวถ้าผ่าน constraint"
      }
    ]
  },
  {
    "id": "07-04",
    "chapter": "7",
    "group": "Database",
    "name": "result.rows / result.rowCount",
    "meaning": "rows คือ array ของแถวที่ query คืน ส่วน rowCount คือจำนวนที่ server รายงานว่าคำสั่งประมวลผล",
    "when": "ตรวจว่า SELECT พบข้อมูลหรือ UPDATE/DELETE มีผลหรือไม่",
    "how": "result.rows เป็น array ของแถวที่ถูกส่งกลับ; result.rowCount เป็นจำนวนแถวที่คำสั่งรายงานว่ากระทบ ทั้งสองใช้ตอบคำถามต่างกัน",
    "inputOutput": "SELECT ที่ไม่พบได้ rows=[]; UPDATE ไม่มี RETURNING อาจได้ rows=[] แต่ rowCount=1 จึงดู rowCount เมื่อต้องรู้ว่าแก้ข้อมูลได้ไหม",
    "pitfall": "rowCount ไม่จำเป็นต้องเท่ากับ rows.length; UPDATE ที่ไม่มี RETURNING อาจมี rowCount แต่ rows ว่าง",
    "source": "https://node-postgres.com/apis/result",
    "origin": {
      "file": "Lab7/src/server.js · ผล query",
      "href": "../Lab7/src/server.js",
      "before": "result คือค่าที่ได้จาก await pool.query(...); ก่อนตัวอย่าง SELECT/UPDATE ต้องประกาศ SQL และส่งค่า id แล้ว"
    },
    "examples": [
      {
        "label": "SELECT ไม่พบ",
        "kind": "excerpt",
        "code": "if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });",
        "expected": "ถ้า SELECT คืน rows=[] แสดงว่าไม่มี ID นั้น route ตอบ 404"
      },
      {
        "label": "UPDATE ไม่มี RETURNING",
        "kind": "excerpt",
        "code": "if (result.rowCount === 0) return res.status(404).json({ error: 'Not found' });",
        "expected": "UPDATE ที่ไม่มี RETURNING อาจได้ rowCount=1 แม้ rows=[] จึงใช้ rowCount ตรวจผล"
      }
    ]
  },
  {
    "id": "07-05",
    "chapter": "7",
    "group": "SQL",
    "name": "SELECT / WHERE / ORDER BY",
    "meaning": "เลือก column, กรองแถว และเรียงผลลัพธ์",
    "when": "ทำ GET ทั้งหมดหรือ GET ตาม ID",
    "how": "SELECT ระบุ column ที่อยากอ่าน; WHERE กรองแถวตามเงื่อนไข; ORDER BY กำหนดลำดับ ถ้าไม่มี ORDER BY อย่าพึ่งลำดับที่ฐานข้อมูลคืน",
    "inputOutput": "SELECT ส่งกลับหลายแถวได้ จึงอ่าน result.rows; WHERE id = $1 อาจได้หนึ่งหรือศูนย์แถว แยกกรณี 404 เมื่อไม่พบ",
    "pitfall": "GET ID ต้อง validate ID ก่อนส่งเข้า query และแยก 400 กับ 404",
    "source": "",
    "origin": {
      "file": "Lab7/database/schema.sql · SQL",
      "href": "../Lab7/database/schema.sql",
      "before": "รัน SQL ใน psql หรือส่งผ่าน pool.query; ตาราง courses ต้องถูกสร้างจาก schema.sql ก่อน"
    },
    "examples": [
      {
        "label": "รายการทั้งหมด",
        "kind": "sql",
        "code": "SELECT id, name, credits FROM courses ORDER BY id;",
        "expected": "SELECT ทุกแถวเรียงตาม id; ผลเป็นชุดแถว ไม่ใช่ object แถวเดียว"
      },
      {
        "label": "รายการเดียว",
        "kind": "sql",
        "code": "SELECT id, name, credits FROM courses WHERE id = $1;",
        "expected": "WHERE id = $1 ต้องส่ง values เช่น [7] เมื่อรันผ่าน pg; ถ้าไม่พบได้ rows=[]"
      }
    ]
  },
  {
    "id": "07-06",
    "chapter": "7",
    "group": "SQL",
    "name": "INSERT ... RETURNING",
    "meaning": "เพิ่มแถวแล้วขอข้อมูลที่ฐานข้อมูลบันทึกจริง รวม ID ที่สร้างให้",
    "when": "ตอบ POST ด้วย 201 และข้อมูลใหม่",
    "how": "INSERT เพิ่มแถวใหม่; RETURNING ให้ฐานข้อมูลส่ง column ของแถวที่สร้างกลับมาทันที รวมค่า id ที่ฐานข้อมูลกำหนด",
    "inputOutput": "ใช้ result.rows[0] ตอบ client หลังสร้างสำเร็จ ถ้าไม่ใส่ RETURNING จะดู row ที่สร้างจาก result.rows ไม่ได้",
    "pitfall": "ตรวจ input ก่อน INSERT; ถ้าไม่ใช้ RETURNING จะไม่มี record ใหม่ใน result.rows",
    "source": "",
    "origin": {
      "file": "Lab7/src/server.js · POST course",
      "href": "../Lab7/src/server.js",
      "before": "ก่อน SQL ให้ตรวจ name/credits จาก req.body; sql คือ string คำสั่ง INSERT ในตัวอย่างแรก และ pool มาจาก db.js"
    },
    "examples": [
      {
        "label": "สร้างรายวิชา",
        "kind": "sql",
        "code": "INSERT INTO courses (name, credits) VALUES ($1, $2) RETURNING id, name, credits;",
        "expected": "RETURNING คืนแถวที่เพิ่ม รวม id ที่ฐานข้อมูลสร้าง"
      },
      {
        "label": "ใช้ผลใน Express",
        "kind": "sql",
        "code": "const { name, credits } = req.body;\nconst sql = 'INSERT INTO courses (name, credits) VALUES ($1, $2) RETURNING id, name, credits';\nconst result = await pool.query(sql, [name.trim(), credits]);\nreturn res.status(201).json(result.rows[0]);",
        "expected": "result.rows[0] คือแถวใหม่ จึงส่ง 201 และข้อมูลแถวนั้น; ตัวอย่างนี้อยู่ใน async route ที่มี res"
      }
    ]
  },
  {
    "id": "07-07",
    "chapter": "7",
    "group": "SQL",
    "name": "UPDATE / DELETE ... WHERE ... RETURNING",
    "meaning": "แก้หรือลบเฉพาะแถวที่ระบุ และดูว่ามีแถวนั้นจริงไหม",
    "when": "ทำ PUT/DELETE ตาม ID",
    "how": "UPDATE เปลี่ยนค่าของแถวที่ WHERE เลือก; DELETE ลบแถวนั้น; RETURNING ส่งข้อมูลแถวที่ถูกแก้หรือลบกลับมา",
    "inputOutput": "ตรวจ result.rowCount หรือ result.rows.length เพื่อแยกกรณี ID ไม่มีอยู่ WHERE ต้องระบุให้ถูกก่อนรัน เพราะถ้าขาดอาจแก้หรือลบทุกแถว",
    "pitfall": "ลืม WHERE จะกระทบทุกแถว; ไม่พบ ID ต้องตอบ 404",
    "source": "",
    "origin": {
      "file": "Lab7/src/server.js · PUT/DELETE",
      "href": "../Lab7/src/server.js",
      "before": "ตาราง courses ต้องมี; name/credits มาจาก body และ id มาจาก path หลัง validate; values จับตามลำดับ $1–$3"
    },
    "examples": [
      {
        "label": "แก้",
        "kind": "sql",
        "code": "UPDATE courses SET name = $1, credits = $2 WHERE id = $3 RETURNING id, name, credits;",
        "expected": "UPDATE กระทบเฉพาะ id=$3 และ RETURNING คืนค่าหลังแก้"
      },
      {
        "label": "ลบ",
        "kind": "sql",
        "code": "DELETE FROM courses WHERE id = $1 RETURNING id;\n-- rows.length === 0 หมายถึงไม่พบ ID",
        "expected": "DELETE กระทบเฉพาะ id=$1; rows ว่างหมายถึงไม่มีรายการให้ลบ"
      }
    ]
  },
  {
    "id": "07-08",
    "chapter": "7",
    "group": "SQL",
    "name": "CREATE TABLE / PRIMARY KEY / NOT NULL / CHECK",
    "meaning": "สร้าง schema และให้ฐานข้อมูลช่วยบังคับความถูกต้องอีกชั้น",
    "when": "เริ่ม Lab ฐานข้อมูลหรืออธิบายว่าทำไมค่า invalid ไม่ควรบันทึก",
    "how": "CREATE TABLE กำหนดโครงสร้าง; PRIMARY KEY ระบุ ID ไม่ซ้ำ; NOT NULL บังคับว่าห้ามว่าง; CHECK กำหนดเงื่อนไข เช่น credits BETWEEN 1 AND 6",
    "inputOutput": "ฐานข้อมูลจะปฏิเสธค่าที่ละเมิด constraint แต่ API ควรตรวจ input และตอบ 400 ที่เข้าใจได้ก่อนปล่อย query ล้ม",
    "pitfall": "constraint ไม่แทน validation ฝั่ง API เพราะ API ควรตอบ 400 ที่อธิบายได้",
    "source": "",
    "origin": {
      "file": "Lab7/database/schema.sql · psql",
      "href": "../Lab7/database/schema.sql",
      "before": "เปิด psql ในฐานข้อมูลสำหรับ Lab7 ก่อนรัน schema; ตัวอย่าง CREATE TABLE เป็นโครงสร้างที่ API จะใช้"
    },
    "examples": [
      {
        "label": "schema จาก Lab7",
        "kind": "sql",
        "code": "CREATE TABLE courses (\n  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name VARCHAR(150) NOT NULL,\n  credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 6)\n);",
        "expected": "หลัง CREATE ตาราง courses มี id, name, credits และ CHECK ช่วง 1–6"
      },
      {
        "label": "ตรวจข้อมูล",
        "kind": "sql",
        "code": "SELECT id, name, credits FROM courses ORDER BY id;",
        "expected": "SELECT ใช้ดูแถวที่บันทึกจริง; ถ้าไม่มีข้อมูลผลจะว่างแต่ไม่ถือว่า SQL ผิด"
      }
    ]
  },
  {
    "id": "07-09",
    "chapter": "7",
    "group": "Terminal",
    "name": "psql / dt / d / i",
    "meaning": "ใช้ PostgreSQL CLI ต่อฐานข้อมูล ดูตาราง ดู schema และรันไฟล์ SQL",
    "when": "API ตอบ 500 หรืออยากตรวจว่าตารางถูกสร้างแล้ว",
    "how": "psql เป็นโปรแกรมคุยกับ PostgreSQL; คำสั่งที่ขึ้นต้นด้วย backslash เป็นคำสั่งของ psql ไม่ใช่ SQL: \\dt ดูตาราง, \\d ชื่อตาราง ดู schema, \\i ไฟล์ รัน SQL",
    "inputOutput": "หลังเชื่อมต่อให้เช็กชื่อฐานข้อมูลและตารางก่อน ถ้า API ต่อฐานข้อมูลคนละตัวกับ psql ผลที่เห็นจะไม่ตรงกัน",
    "pitfall": "รันกับฐานข้อมูลตัวเดียวกับ backend; อย่าวางรหัสผ่านในคำสั่งที่แชร์ต่อ",
    "source": "",
    "origin": {
      "file": "Terminal · PostgreSQL CLI",
      "href": "../Lab7/database/schema.sql",
      "before": "ติดตั้ง PostgreSQL และสร้างฐาน course_db กับ user app_user ตามสภาพแวดล้อมตัวเอง; database/schema.sql เป็นไฟล์ที่ต้องมี"
    },
    "examples": [
      {
        "label": "เข้า psql และดู schema",
        "kind": "command",
        "code": "psql -U app_user -d course_db\n\\dt\n\\d courses",
        "expected": "\\dt แสดงตาราง; \\d courses แสดง column และ constraint ของตาราง"
      },
      {
        "label": "รันไฟล์ schema และลอง query",
        "kind": "command",
        "code": "\\i database/schema.sql\nSELECT * FROM courses;",
        "expected": "\\i รันไฟล์ schema จากโฟลเดอร์ปัจจุบันใน psql; SELECT ตรวจข้อมูลหลังสร้าง"
      }
    ]
  },
  {
    "id": "07-10",
    "chapter": "7",
    "group": "Validation",
    "name": "Number.isSafeInteger() / Number.isInteger()",
    "meaning": "ตรวจ ID และ credits ว่าเป็นจำนวนเต็มตามช่วงที่โจทย์กำหนด",
    "when": "ก่อน query ตาม ID หรือ INSERT/UPDATE credits",
    "how": "Number.isInteger(x) ยืนยันว่า x เป็น number จำนวนเต็ม; Number.isSafeInteger(x) เพิ่มการตรวจว่าเลขอยู่ในช่วงที่ JavaScript แทนได้อย่างแม่นยำ",
    "inputOutput": "req.params.id เป็น string จึงต้องแปลงก่อน เช่น Number(id) แล้วเช็กว่าเป็นจำนวนเต็มบวก ส่วน credits ต้องตรวจช่วง 1–6 เพิ่ม",
    "pitfall": "Number(\"abc\") เป็น NaN และ Number(\"\") เป็น 0; ต้องตรวจช่วงด้วย",
    "source": "",
    "origin": {
      "file": "Lab7/src/server.js · validation",
      "href": "../Lab7/src/server.js",
      "before": "ตัวอย่างอยู่ใน route ที่มี req/res; req.params.id เป็น string ส่วน credits มาจาก req.body; ก่อน query ต้องตรวจทั้งชนิดและช่วง"
    },
    "examples": [
      {
        "label": "ID",
        "kind": "excerpt",
        "code": "const id = Number(req.params.id);\nif (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: \"Invalid ID\" });",
        "expected": "ID ที่แปลงแล้วเป็นจำนวนเต็มบวกจึงใช้ query ได้; ถ้าผิดตอบ 400"
      },
      {
        "label": "credits",
        "kind": "excerpt",
        "code": "const credits = req.body?.credits;\nif (!Number.isInteger(credits) || credits < 1 || credits > 6) return res.status(400).json({ error: \"Invalid credits\" });",
        "expected": "credits ต้องเป็น number จำนวนเต็ม 1–6; ถ้าเป็น string \"3\" ต้องตัดสินตาม contract ก่อนแปลง"
      }
    ]
  },
  {
    "id": "08-01",
    "chapter": "8",
    "group": "Forms",
    "name": "form method=\"post\" / express.urlencoded()",
    "meaning": "ฟอร์ม HTML ส่งข้อมูลแบบ URL-encoded และ Express แปลงเป็น req.body",
    "when": "ทำหน้า login หรือหน้า OTP แบบ Lab8",
    "how": "HTML form ที่ method=\"post\" ส่งข้อมูลตามชื่อ name ของ input; express.urlencoded() แปลง body รูปแบบ application/x-www-form-urlencoded ให้ Express",
    "inputOutput": "เมื่อผู้ใช้ submit ค่าอยู่ใน req.body.username หรือ req.body.otp ตรวจ field ว่ามีและรูปแบบถูกก่อนใช้ โดยเฉพาะค่าที่ client ส่งเองได้",
    "pitfall": "ถ้า server เปิดเฉพาะ express.json() จะอ่าน form body ไม่ได้ตามที่คาด",
    "source": "https://expressjs.com/en/guide/using-middleware.html",
    "origin": {
      "file": "Lab8/front/index.html → server.js",
      "href": "../Lab8/front/index.html",
      "before": "HTML input ต้องมี name=\"username\"; ฝั่ง server มี const app = express() แล้ว app.use(express.urlencoded(...)) ก่อน route"
    },
    "examples": [
      {
        "label": "HTML form",
        "kind": "excerpt",
        "code": "<form action=\"/login\" method=\"post\">\n  <input name=\"username\" required>\n  <button type=\"submit\">เข้าสู่ระบบ</button>\n</form>",
        "expected": "กด submit แล้ว browser ส่ง POST /login พร้อม username ใน form body"
      },
      {
        "label": "Express",
        "kind": "excerpt",
        "code": "app.use(express.urlencoded({ extended: false }));\napp.post(\"/login\", (req, res) => console.log(req.body.username));",
        "expected": "ใน POST /login ค่า username อยู่ที่ req.body.username; ควรตอบ response ไม่ใช่แค่ console.log"
      }
    ]
  },
  {
    "id": "08-02",
    "chapter": "8",
    "group": "Cookies",
    "name": "cookieParser() / req.cookies",
    "meaning": "อ่าน cookie ที่ browser ส่งกลับมาให้ server",
    "when": "ค้น OTP challenge หรือ session identifier",
    "how": "cookieParser() อ่าน Cookie header แล้วสร้าง req.cookies ซึ่งเป็น object ของชื่อ cookie กับค่า cookie ที่ browser ส่ง",
    "inputOutput": "req.cookies.challengeId อาจไม่มีหรือถูกแก้ค่าได้ ต้องนำ ID ไปค้น state ฝั่ง server และเช็กผล get() ก่อนอ่าน OTP",
    "pitfall": "cookie เป็นข้อมูลจาก client ต้องตรวจว่ามีและอ้างถึง state ที่ถูกต้องก่อนใช้",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · cookie middleware",
      "href": "../Lab8/server.js",
      "before": "ก่อนใช้ต้อง import cookieParser from \"cookie-parser\" และสร้าง app; pendingLogins เป็น Map ที่ server ประกาศเพื่อเก็บ challenge"
    },
    "examples": [
      {
        "label": "เปิด middleware",
        "kind": "excerpt",
        "code": "app.use(cookieParser());",
        "expected": "หลัง app.use(cookieParser()) route อ่าน req.cookies ได้"
      },
      {
        "label": "อ่าน challenge",
        "kind": "excerpt",
        "code": "const id = req.cookies?.otp_challenge;\nconst pending = id ? pendingLogins.get(id) : null;\nif (!pending) return res.status(401).send(\"Login again\");",
        "expected": "ถ้า cookie ไม่มีหรือหา ID ใน Map ไม่เจอ ให้ตอบ 401 แทนการอ่าน pending.otp จาก undefined"
      }
    ]
  },
  {
    "id": "08-03",
    "chapter": "8",
    "group": "Cookies",
    "name": "res.cookie() / res.clearCookie()",
    "meaning": "ตั้งและลบ cookie ผ่าน response",
    "when": "เก็บ challenge ID ชั่วคราวหรือล้างหลังใช้ OTP",
    "how": "res.cookie(name, value, options) ส่ง Set-Cookie ให้ browser เก็บ; res.clearCookie(name, options) สั่งลบ cookie ด้วยชื่อและตัวเลือกพาธที่สอดคล้องกัน",
    "inputOutput": "ตั้ง httpOnly เพื่อกัน JavaScript อ่าน และ secure เมื่อใช้ HTTPS การลบ cookie ไม่ลบ challenge ใน Map ต้องลบ state ฝั่ง server ด้วย",
    "pitfall": "ลบ cookie อย่างเดียวไม่พอ ต้องลบ state ฝั่ง server ด้วย; Secure ต้องใช้กับ HTTPS",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · OTP cookie",
      "href": "../Lab8/server.js",
      "before": "challengeId เป็น token ที่สร้างตอนเริ่ม OTP; pendingLogins เป็น Map ฝั่ง server; res เป็น parameter ของ route"
    },
    "examples": [
      {
        "label": "ตั้ง cookie",
        "kind": "excerpt",
        "code": "res.cookie(\"otp_challenge\", challengeId, { httpOnly:true, sameSite:\"lax\", maxAge:300000 });",
        "expected": "response ส่ง Set-Cookie ให้ browser เก็บ challenge ID อายุ 5 นาที"
      },
      {
        "label": "ล้างหลังยืนยัน",
        "kind": "excerpt",
        "code": "pendingLogins.delete(challengeId);\nres.clearCookie(\"otp_challenge\", { httpOnly:true, sameSite:\"lax\" });",
        "expected": "ลบทั้ง pendingLogins และ cookie หลังใช้ OTP สำเร็จ เพื่อไม่ให้ใช้ challenge ซ้ำ"
      }
    ]
  },
  {
    "id": "08-04",
    "chapter": "8",
    "group": "Session",
    "name": "session() / req.session",
    "meaning": "เก็บสถานะ login ฝั่ง server และให้ browser ถือ session ID",
    "when": "หลังตรวจ credential และ OTP สำเร็จ",
    "how": "session middleware อ่าน session ID จาก cookie แล้วหาข้อมูล session ฝั่ง server; req.session เป็น object ที่ server ใช้เก็บข้อมูลของผู้ใช้รายนี้",
    "inputOutput": "หลัง OTP ผ่านจึงตั้ง req.session.userId; route ที่ต้องล็อกอินควรเช็ก userId ไม่ใช่แค่มี session object",
    "pitfall": "การมี req.session ไม่ได้แปลว่า login แล้ว ต้องดู field ที่ตั้งหลังพิสูจน์ตัวตน",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · session",
      "href": "../Lab8/server.js",
      "before": "import session from \"express-session\"; SESSION_SECRET ต้องตั้งใน environment; profilePath คือพาธจริงของ front/profile.html"
    },
    "examples": [
      {
        "label": "ตั้ง middleware",
        "kind": "excerpt",
        "code": "app.use(session({ secret: process.env.SESSION_SECRET, resave:false, saveUninitialized:false }));",
        "expected": "middleware เตรียม req.session ให้ route ถัดไป; ยังไม่ได้แปลว่าผู้ใช้ล็อกอิน"
      },
      {
        "label": "ป้องกันหน้า profile",
        "kind": "excerpt",
        "code": "app.get(\"/profile\", (req, res) => {\n  if (!req.session.username) return res.redirect(\"/login\");\n  return res.sendFile(profilePath);\n});",
        "expected": "route ตรวจ req.session.username ที่ตั้งหลัง OTP ผ่าน ถ้าไม่มีให้ redirect ไป /login"
      }
    ]
  },
  {
    "id": "08-05",
    "chapter": "8",
    "group": "Session",
    "name": "req.session.regenerate() / save()",
    "meaning": "สร้าง session ID ใหม่หลัง login และบันทึก session ก่อน redirect",
    "when": "เมื่อ OTP ผ่านแล้วกำลังเข้าสู่ระบบจริง",
    "how": "regenerate() เปลี่ยน session ID หลังยืนยันตัวตนเพื่อลดโอกาสใช้ ID เดิมที่รู้มาก่อน; save() บังคับบันทึกก่อน redirect",
    "inputOutput": "ทั้งคู่ใช้ callback ที่อาจรับ error ต้องจัดการ error ก่อนส่ง 303 และอย่าประกาศว่า login สำเร็จก่อน session ถูกบันทึก",
    "pitfall": "ถ้าใช้ session ID เดิมหลัง login อาจเกิด session fixation; ต้องจัดการ error ของ callback",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · หลัง OTP ผ่าน",
      "href": "../Lab8/server.js",
      "before": "req/res มาจาก POST /otp; user คือบัญชีที่ยืนยัน credential และ OTP แล้ว; session middleware ต้องถูกติดตั้งก่อน route"
    },
    "examples": [
      {
        "label": "สร้าง ID ใหม่",
        "kind": "excerpt",
        "code": "req.session.regenerate((error) => {\n  if (error) return res.status(500).send(\"Session error\");\n  req.session.username = user.name;\n  req.session.save((saveError) => {\n    if (saveError) return res.status(500).send(\"Save failed\");\n    return res.redirect(303, \"/profile\");\n  });\n});",
        "expected": "regenerate สร้าง session ID ใหม่; save บันทึก username ก่อน redirect /profile"
      },
      {
        "label": "ตรวจว่า login แล้ว",
        "kind": "excerpt",
        "code": "if (!req.session.username) return res.status(401).json({ error: \"Login required\" });",
        "expected": "route ป้องกันควรตรวจ username ใน session ไม่ใช่เช็กเพียงว่ามี req.session"
      }
    ]
  },
  {
    "id": "08-06",
    "chapter": "8",
    "group": "Crypto",
    "name": "randomInt() / randomBytes() / padStart()",
    "meaning": "สุ่ม OTP หกหลักและ challenge ID ที่เดาได้ยาก",
    "when": "เริ่มขั้นยืนยันตัวตนด้วย OTP",
    "how": "randomInt(0, 1000000) สุ่มเลข OTP แบบ cryptographic; padStart(6, \"0\") เติมศูนย์หน้าให้ครบหกหลัก; randomBytes สุ่ม token สำหรับ challenge ID",
    "inputOutput": "OTP เป็น string เพราะเลข 000123 ต้องรักษาศูนย์หน้าไว้ challenge ID ใช้จับคู่คำขอกับ OTP โดยควรมีหมดอายุและจำกัดครั้งที่ลอง",
    "pitfall": "Math.random() ไม่เหมาะกับ secret; OTP ต้องมีอายุและจำกัดจำนวนครั้งที่ลอง",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · สร้าง OTP",
      "href": "../Lab8/server.js",
      "before": "import { randomInt, randomBytes } from \"node:crypto\"; ตัวอย่างนี้ทำหลังตรวจ username/password ผ่าน"
    },
    "examples": [
      {
        "label": "OTP หกหลัก",
        "kind": "excerpt",
        "code": "const otp = String(randomInt(0, 1_000_000)).padStart(6, \"0\");",
        "expected": "otp เป็น string หกหลัก รวมกรณีมีเลขศูนย์หน้า เช่น \"000123\""
      },
      {
        "label": "challenge ID",
        "kind": "excerpt",
        "code": "const challengeId = randomBytes(32).toString(\"hex\");",
        "expected": "challengeId เป็น hex token ที่ใช้จับคู่ browser กับ OTP ที่เก็บบน server"
      }
    ]
  },
  {
    "id": "08-07",
    "chapter": "8",
    "group": "State",
    "name": "Map.set() / get() / delete() / Date.now()",
    "meaning": "เก็บ challenge ชั่วคราว, อ่านกลับมา และลบหลังใช้หรือหมดอายุ",
    "when": "OTP flow ที่มี expiration และ attempt limit",
    "how": "Map.set(key, value) เก็บ challenge; get(key) อ่านซึ่งอาจได้ undefined; delete(key) ลบหลังใช้; Date.now() ให้เวลาปัจจุบันหน่วยมิลลิวินาที",
    "inputOutput": "เก็บ expiresAt แล้วเทียบ Date.now() > expiresAt ก่อนตรวจ OTP เสมอ เมื่อไม่พบหรือหมดอายุให้ตอบ error ที่ควบคุมได้ ไม่อ่าน property จาก undefined",
    "pitfall": "ต้องตรวจว่า get() คืนค่าหรือไม่ก่อนอ่าน pending.otp; memory หายเมื่อ restart",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · Map เก็บ challenge",
      "href": "../Lab8/server.js",
      "before": "ประกาศ const pendingLogins = new Map() ก่อน route; id มาจาก challenge ID; otp มาจาก randomInt"
    },
    "examples": [
      {
        "label": "สร้าง challenge",
        "kind": "excerpt",
        "code": "pendingLogins.set(id, { otp, expiresAt: Date.now() + 5*60*1000, attempts:0 });",
        "expected": "Map เก็บ OTP, เวลาหมดอายุ และจำนวนครั้งที่ลองไว้ใต้ id"
      },
      {
        "label": "ตรวจและลบ",
        "kind": "excerpt",
        "code": "const pending = pendingLogins.get(id);\nif (!pending || Date.now() >= pending.expiresAt) return res.status(401).send(\"Expired\");\npendingLogins.delete(id);",
        "expected": "get อาจคืน undefined ต้องเช็กก่อน; ถ้าไม่พบหรือหมดอายุให้ตอบ 401 แล้วลบ state ตาม flow"
      }
    ]
  },
  {
    "id": "08-08",
    "chapter": "8",
    "group": "Email",
    "name": "nodemailer.createTransport() / sendMail()",
    "meaning": "ตั้งค่าการส่งอีเมลและส่ง OTP ให้ผู้ใช้",
    "when": "Lab8 ส่งรหัสทางอีเมลหลัง credential ผ่าน",
    "how": "createTransport(config) สร้างตัวส่งอีเมลตาม SMTP config; sendMail(options) ส่งข้อความจริงและคืน Promise",
    "inputOutput": "ให้ await sendMail แล้วจัดการกรณีส่งไม่สำเร็จ ตรวจว่า to, subject และข้อความถูกต้อง ห้ามส่งรหัสหรือ SMTP password ไปหน้าเว็บหรือ log สาธารณะ",
    "pitfall": "อย่าใส่ SMTP password ใน source; ถ้าส่งอีเมลล้มต้องไม่สร้าง challenge ที่ใช้ต่อได้",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · ส่งอีเมล",
      "href": "../Lab8/server.js",
      "before": "import nodemailer from \"nodemailer\"; user.email มาจากบัญชีที่ตรวจแล้ว; otp มาจากขั้นสุ่มรหัส; SMTP_USER/PASS ตั้งใน environment"
    },
    "examples": [
      {
        "label": "สร้าง transporter",
        "kind": "excerpt",
        "code": "const transporter = nodemailer.createTransport({ host:\"smtp.gmail.com\", port:465, secure:true, auth:{ user:process.env.SMTP_USER, pass:process.env.SMTP_PASS } });",
        "expected": "transporter เป็น object ที่ใช้ส่งอีเมล ไม่ใช่ผลการส่ง"
      },
      {
        "label": "ส่งรหัส",
        "kind": "excerpt",
        "code": "await transporter.sendMail({ to:user.email, subject:\"Verification code\", text:`Code: ${otp}` });",
        "expected": "await sendMail คืนข้อมูลการส่งหรือโยน error; ถ้าล้มต้องจัดการก่อนให้ผู้ใช้ไปขั้น OTP"
      }
    ]
  },
  {
    "id": "08-09",
    "chapter": "8",
    "group": "Response",
    "name": "res.redirect(303, path)",
    "meaning": "สั่ง browser ไปหน้าใหม่หลัง POST โดยใช้ 303 เพื่อให้คำขอถัดไปเป็น GET",
    "when": "หลังส่ง OTP หรือ login สำเร็จ",
    "how": "res.redirect(303, path) ส่ง Location header ให้ browser ทำ GET ไปยังหน้าใหม่หลัง POST วิธีนี้ช่วยไม่ให้ refresh แล้วส่งฟอร์มซ้ำ",
    "inputOutput": "ผลคือ response 303 ไม่ใช่ HTML ของหน้าปลายทาง ใน API test อาจต้องปิดการตาม redirect เพื่อ assert 303 โดยตรง",
    "pitfall": "redirect ไม่แทนการตรวจสิทธิ์ หน้าเป้าหมายต้องตรวจ session เอง",
    "source": "",
    "origin": {
      "file": "Lab8/server.js · POST แล้วเปลี่ยนหน้า",
      "href": "../Lab8/server.js",
      "before": "ตัวอย่างทั้งสองอยู่ใน route ที่มี res; หลังส่งอีเมลจึงไป /otp และหลังตรวจ OTP/session สำเร็จจึงไป /profile"
    },
    "examples": [
      {
        "label": "หลังส่ง OTP",
        "kind": "excerpt",
        "code": "return res.redirect(303, \"/otp\");",
        "expected": "303 ให้ browser GET /otp แทนการส่ง POST ซ้ำ"
      },
      {
        "label": "หลัง login",
        "kind": "excerpt",
        "code": "return res.redirect(303, \"/profile\");",
        "expected": "303 ให้ browser GET /profile; หน้านี้ยังต้องตรวจ session ก่อนแสดงข้อมูล"
      }
    ]
  },
  {
    "id": "09-01",
    "chapter": "9",
    "group": "เริ่มทำโจทย์",
    "name": "Arrange → Act → Assert",
    "meaning": "จัด test เป็นสามช่วง: เตรียม state, ลงมือทำ, ตรวจผลที่เกิดจริง",
    "when": "ทุกครั้งก่อนเขียน test ใหม่",
    "how": "Arrange เตรียมข้อมูลก่อนทดสอบ; Act ทำเพียงการกระทำที่ต้องการตรวจ; Assert เปรียบเทียบผลจริงกับกฎโจทย์ แยกสามช่วงนี้แล้วอ่าน test ได้ง่าย",
    "inputOutput": "ตัวอย่าง: Arrange สร้าง booking เดิม → Act จองเวลาทับ → Assert ได้ 409 และจำนวน booking ยังเท่าเดิม",
    "pitfall": "ถ้าไม่รู้ expected result ให้กลับไปอ่าน requirement อย่าเดาจากโค้ดปัจจุบัน",
    "source": "https://playwright.dev/docs/writing-tests",
    "origin": {
      "file": "src/02-booking-rules.js + ไฟล์ test",
      "href": "../src/02-booking-rules.js",
      "before": "overlaps ถูก export จาก 02-booking-rules.js; test import ฟังก์ชันและ expect ก่อนใช้ ตัวอย่าง API ใช้ request fixture กับ booking ที่ประกาศในไฟล์ test"
    },
    "examples": [
      {
        "label": "Unit: ตรวจเวลาทับ",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nimport { overlaps } from './02-booking-rules.js';\ntest('เวลาทับกันต้องเป็น conflict', () => {\n  const existing = { start:'09:00', end:'10:00' }; // Arrange\n  const conflict = overlaps('09:30','10:30',existing.start,existing.end); // Act\n  expect(conflict).toBe(true); // Assert\n});",
        "expected": "เวลา 09:30–10:30 ทับ 09:00–10:00 จึงได้ true"
      },
      {
        "label": "API: สร้างรายการ",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\nconst booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\ntest('สร้างรายการจอง', async ({ request }) => {\n  const reset = await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } }); // Arrange\n  expect(reset.status()).toBe(200);\n  const response = await request.post('/api/bookings', { data:booking }); // Act\n  expect(response.status()).toBe(201); // Assert\n});",
        "expected": "หลัง reset แล้ว POST booking ที่ถูกต้องได้ 201; ต้องประกาศ booking ก่อน test"
      }
    ]
  },
  {
    "id": "09-02",
    "chapter": "9",
    "group": "Vitest",
    "name": "test() / describe() / expect()",
    "meaning": "นิยาม test, รวมกลุ่ม test และระบุผลที่คาดด้วย assertion",
    "when": "ตรวจฟังก์ชันที่ไม่ต้องเปิด browser หรือฐานข้อมูล",
    "how": "test(name, callback) กำหนดกรณีทดสอบ; describe(name, callback) จัดกลุ่ม; expect(actual) เริ่ม assertion ที่บอกว่าผลจริงต้องเป็นอะไร",
    "inputOutput": "ชื่อ test ควรบอก input และผล เช่น \"credits 7 returns 400\" ถ้า assertion ไม่ผ่าน runner จะแสดงค่าจริงและค่าที่คาดให้เปรียบเทียบ",
    "pitfall": "ชื่อ test ควรบอกพฤติกรรม ไม่ใช่ \"test works\"",
    "source": "https://vitest.dev/guide/learn/writing-tests",
    "origin": {
      "file": "src/06-unit-tests.test.js",
      "href": "../src/06-unit-tests.test.js",
      "before": "ไฟล์ test import { describe, test, expect } จาก vitest และ import overlaps จาก ./02-booking-rules.js"
    },
    "examples": [
      {
        "label": "หนึ่งกรณี",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nimport { overlaps } from './02-booking-rules.js';\ntest('ช่วงเวลาที่ติดกันไม่ทับ', () => {\n  expect(overlaps('09:00','10:00','10:00','11:00')).toBe(false);\n});",
        "expected": "ช่วง 09:00–10:00 ติด 10:00–11:00 พอดี จึงไม่ทับและ test ผ่าน"
      },
      {
        "label": "จัดกลุ่ม",
        "kind": "runnable",
        "code": "import { describe, test, expect } from 'vitest';\nimport { validateBooking } from './02-booking-rules.js';\ndescribe('ตรวจข้อมูลจอง', () => {\n  test('เวลาเริ่มเท่าจบไม่ผ่าน', () => {\n    const booking = { room:'A', date:'2026-11-16', start:'10:00', end:'10:00' };\n    expect(validateBooking(booking)).toMatchObject({ valid:false, field:'time' });\n  });\n});",
        "expected": "กลุ่ม describe ควรมี assertion จริง เช่น expect(validateBooking(...)).toMatchObject(...) ไม่ใช้ /* assert */ ในงานจริง"
      }
    ]
  },
  {
    "id": "09-03",
    "chapter": "9",
    "group": "Vitest",
    "name": "test.each() / beforeEach()",
    "meaning": "รัน test logic เดียวกับหลาย input และเตรียม state ใหม่ก่อนแต่ละ test",
    "when": "มี valid/invalid partitions หลายค่า หรือ function ใช้ state",
    "how": "test.each(cases) รัน test เดียวซ้ำกับชุดข้อมูลหลายแถว; beforeEach(callback) เตรียมสภาพเริ่มต้นก่อนทุก test ในกลุ่ม",
    "inputOutput": "ให้แต่ละแถวมี input และ expected ชัดเจน อย่าใช้ beforeEach ซ่อนการเตรียมข้อมูลสำคัญจนคนอ่านหาไม่เจอ",
    "pitfall": "ถ้า state ร่วมกันโดยไม่ reset test อาจผ่านเดี่ยวแต่ล้มเมื่อรันทั้งชุด",
    "source": "https://vitest.dev/guide/learn/writing-tests",
    "origin": {
      "file": "src/06-unit-tests.test.js",
      "href": "../src/06-unit-tests.test.js",
      "before": "ไฟล์ test import test/expect/beforeEach จาก vitest; toMinutes มาจาก 02-booking-rules.js; createStore เป็นตัวอย่างฟังก์ชันสร้าง store ใหม่ ซึ่งในชุดจริงชื่อ createBookingStore"
    },
    "examples": [
      {
        "label": "หลายรูปแบบเวลา",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nimport { toMinutes } from './02-booking-rules.js';\ntest.each(['24:00', '9:00', '12:60', null])('ปฏิเสธ %s', (value) => {\n  expect(toMinutes(value)).toBeNull();\n});",
        "expected": "ทุกค่าใน array ถูกส่งเข้า test แยกกันและควรได้ null"
      },
      {
        "label": "เริ่ม store ใหม่",
        "kind": "runnable",
        "code": "import { beforeEach, test, expect } from 'vitest';\nimport { createBookingStore } from './03-booking-store.js';\nlet store;\nbeforeEach(() => { store = createBookingStore(); });\ntest('เริ่มจากข้อมูลว่าง', () => { expect(store.list()).toEqual([]); });",
        "expected": "beforeEach สร้าง store ใหม่ก่อนทุก test; อย่าลืม import createBookingStore ก่อนใช้"
      }
    ]
  },
  {
    "id": "09-04",
    "chapter": "9",
    "group": "Vitest",
    "name": "toBe() / toEqual() / toMatchObject()",
    "meaning": "เทียบค่าเดี่ยว, เทียบ object/array แบบลึก หรือเทียบเฉพาะ field ที่สนใจ",
    "when": "เลือก assertion ให้ตรงกับสิ่งที่ต้องพิสูจน์",
    "how": "toBe เทียบค่าแบบ strict equality; toEqual เทียบโครงสร้าง object/array ลึก; toMatchObject เทียบเฉพาะ field ที่ระบุ",
    "inputOutput": "ถ้าสร้าง object สองตัวหน้าตาเหมือนกัน ใช้ toEqual ไม่ใช่ toBe; ถ้าสนใจแค่ id และ status ใช้ toMatchObject แต่ field อื่นจะไม่ถูกตรวจ",
    "pitfall": "toBe ใช้กับ object คนละ instance แล้วอาจไม่ผ่าน; toMatchObject ไม่ตรวจ field ที่ไม่ได้ระบุ",
    "source": "https://vitest.dev/api/expect.html",
    "origin": {
      "file": "src/06-unit-tests.test.js",
      "href": "../src/06-unit-tests.test.js",
      "before": "ตัวอย่าง import เครื่องมือ Vitest และฟังก์ชัน ROOMS/validateBooking จาก 02-booking-rules.js; status และ body ถูกสร้างให้เห็นก่อน assertion"
    },
    "examples": [
      {
        "label": "ค่าและ array",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nimport { ROOMS } from './02-booking-rules.js';\ntest('ค่าเดี่ยวและ array', () => {\n  const status = 201;\n  expect(status).toBe(201);\n  expect(ROOMS).toEqual(['A','B','C']);\n});",
        "expected": "status=201 ผ่าน toBe; ROOMS array ตรงตามลำดับผ่าน toEqual"
      },
      {
        "label": "บาง field ของผล validation",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nimport { validateBooking } from './02-booking-rules.js';\ntest('ระบุ field ที่ผิด', () => {\n  const body = validateBooking({ room:'A', date:'2026-11-16', start:'10:00', end:'10:00' });\n  expect(body).toMatchObject({ valid:false, field:'time' });\n});",
        "expected": "validateBooking คืน { valid:false, field:\"time\" }; toMatchObject ตรวจเฉพาะ field ที่ระบุ"
      }
    ]
  },
  {
    "id": "09-05",
    "chapter": "9",
    "group": "Vitest",
    "name": "toHaveLength() / toThrow() / rejects.toThrow()",
    "meaning": "ตรวจจำนวนรายการ, error จาก function synchronous และ error จาก Promise",
    "when": "ยืนยันว่าไม่สร้างข้อมูลซ้ำหรือปฏิเสธ input ที่ใช้ไม่ได้",
    "how": "toHaveLength(n) ตรวจจำนวน; toThrow() ตรวจฟังก์ชันที่โยน error ทันที; rejects.toThrow() รอ Promise ที่ปฏิเสธแล้วตรวจ error",
    "inputOutput": "สำหรับ synchronous เขียน expect(() => fn()).toThrow(); สำหรับ async เขียน await expect(fn()).rejects.toThrow() อย่าเรียก fn() ก่อนส่งให้ expect ในกรณีแรก",
    "pitfall": "toThrow ต้องส่ง function ให้ expect ไม่ใช่เรียก function ก่อน; async ใช้ rejects",
    "source": "https://vitest.dev/api/expect.html",
    "origin": {
      "file": "src/06-unit-tests.test.js",
      "href": "../src/06-unit-tests.test.js",
      "before": "ไฟล์ test import expect และ overlaps; bookings ต้องประกาศเป็น array; loadCourses เป็นฟังก์ชันตัวอย่างที่คืน Promise reject เมื่อฐานข้อมูลล้ม"
    },
    "examples": [
      {
        "label": "จำนวนรายการและ throw",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nimport { overlaps } from './02-booking-rules.js';\ntest('จำนวนและเวลาไม่ถูกต้อง', () => {\n  const bookings = [{ room:'A' }];\n  expect(bookings).toHaveLength(1);\n  expect(() => overlaps('bad','10:00','09:00','11:00')).toThrow(TypeError);\n});",
        "expected": "array หนึ่งรายการผ่าน; overlaps ที่มีเวลา \"bad\" โยน TypeError ตามกฎจริง"
      },
      {
        "label": "Promise ที่ reject",
        "kind": "runnable",
        "code": "import { test, expect } from 'vitest';\nasync function loadCourses() { throw new Error('Database unavailable'); }\ntest('รายงานเมื่อฐานข้อมูลล้ม', async () => {\n  await expect(loadCourses()).rejects.toThrow('Database unavailable');\n});",
        "expected": "Promise ที่ reject พร้อมข้อความ Database unavailable ทำให้ rejects.toThrow ผ่าน"
      }
    ]
  },
  {
    "id": "09-06",
    "chapter": "9",
    "group": "Vitest",
    "name": "vi.fn() / vi.spyOn() (เสริม)",
    "meaning": "สร้าง mock function หรือติดตามการเรียก function เพื่อแยก dependency ใน unit test",
    "when": "โจทย์ให้ทดสอบการเรียก email/API โดยไม่ส่งจริง",
    "how": "vi.fn() สร้างฟังก์ชันปลอมที่บันทึกจำนวนครั้งและ argument; vi.spyOn(object, method) เฝ้าดูหรือแทน method ที่มีอยู่",
    "inputOutput": "ใช้ตรวจว่า dependency ถูกเรียกอย่างไร เช่นส่ง email หนึ่งครั้ง โดยไม่ส่งจริง หลัง test ควรคืน mock เมื่อกระทบ test อื่น",
    "pitfall": "ใช้เมื่อจำเป็น; อย่า mock กฎธุรกิจที่ต้องการทดสอบเอง",
    "source": "https://vitest.dev/api/mock",
    "origin": {
      "file": "Vitest · ตัวอย่างเสริมเรื่อง mock",
      "href": "../src/06-unit-tests.test.js",
      "before": "ไฟล์ test ต้อง import { test, expect, vi } จาก vitest; sendMail ในตัวอย่างแรกเป็น mock ที่สร้างด้วย vi.fn()"
    },
    "examples": [
      {
        "label": "mock ส่งอีเมล",
        "kind": "runnable",
        "code": "import { test, expect, vi } from 'vitest';\ntest('เรียกส่งอีเมลหนึ่งครั้ง', async () => {\n  const sendMail = vi.fn().mockResolvedValue({ accepted:['user@example.test'] });\n  await sendMail({ to:'user@example.test' });\n  expect(sendMail).toHaveBeenCalledTimes(1);\n});",
        "expected": "เรียก mock หนึ่งครั้งจึงผ่าน toHaveBeenCalledTimes(1) โดยไม่ส่งอีเมลจริง"
      },
      {
        "label": "spy method",
        "kind": "runnable",
        "code": "import { test, expect, vi } from 'vitest';\ntest('ติดตามการเขียน error', () => {\n  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});\n  try { console.error('Database unavailable');\n    expect(spy).toHaveBeenCalledWith('Database unavailable');\n  } finally { spy.mockRestore(); }\n});",
        "expected": "spy ติดตาม console.error แล้ว mockRestore คืน method เดิม; ใน test จริงควรใช้ try/finally หรือ afterEach"
      }
    ]
  },
  {
    "id": "09-07",
    "chapter": "9",
    "group": "CLI · Vitest",
    "name": "npx vitest run / watch / --coverage",
    "meaning": "รัน Unit tests ครั้งเดียว, เฝ้าดูการเปลี่ยนไฟล์ หรือดู coverage",
    "when": "หลังเขียนหรือแก้ logic",
    "how": "npx vitest run รันครั้งเดียวแล้วจบ เหมาะก่อนส่งงาน; vitest watch รันใหม่เมื่อไฟล์เปลี่ยน; --coverage รายงานส่วนโค้ดที่ test แตะถึง",
    "inputOutput": "ผลที่ต้องอ่านคือ test ผ่าน/ล้มและ stack trace ไม่ใช่ตัวเลข coverage อย่างเดียว Coverage ไม่บอกว่า assertion ตรวจผลถูกต้องหรือไม่",
    "pitfall": "coverage สูงไม่ได้แปลว่าตรวจถูกทุกกรณี; ถ้าใช้คำสั่งผ่าน npm scripts ให้ดูชื่อใน package.json",
    "source": "https://vitest.dev/guide/cli",
    "origin": {
      "file": "Terminal · labt2/src",
      "href": "../src/package.json",
      "before": "เปิด Terminal ที่ labt2/src และรัน npm install ก่อน; scripts และไฟล์ test อยู่ในโฟลเดอร์นี้"
    },
    "examples": [
      {
        "label": "รันทั้งชุดหรือเฉพาะไฟล์",
        "kind": "excerpt",
        "code": "cd labt2/src\nnpx vitest run\nnpx vitest run 06-unit-tests.test.js",
        "expected": "vitest run สรุปจำนวน test ผ่าน/ล้มแล้วจบ; ระบุไฟล์เพื่อรันเฉพาะชุดได้"
      },
      {
        "label": "ระหว่างแก้และดู coverage",
        "kind": "excerpt",
        "code": "cd labt2/src\nnpx vitest watch\n# coverage ต้องติดตั้ง provider ที่ตรงกับ Vitest ก่อน\nnpx vitest run --coverage",
        "expected": "watch รอการแก้ไฟล์; coverage ต้องมี provider ที่ติดตั้งตามเวอร์ชัน Vitest"
      }
    ]
  },
  {
    "id": "09-08",
    "chapter": "9",
    "group": "Playwright · Setup",
    "name": "test.beforeEach() / test.describe()",
    "meaning": "เตรียม state ก่อนแต่ละ test และจัดกลุ่มตามพฤติกรรม",
    "when": "API/E2E tests ใช้ฐานข้อมูลหรือ server เดียวกัน",
    "how": "test.beforeEach() เตรียมข้อมูลก่อนแต่ละ Playwright test; test.describe() รวม test ตาม feature เพื่อให้รายงานอ่านง่าย",
    "inputOutput": "ถ้า API ใช้ข้อมูลร่วมกัน ต้อง reset ผ่านช่องทางสำหรับ test ก่อนแต่ละกรณี เพื่อไม่ให้ test ผ่านเฉพาะตอนรันเดี่ยว",
    "pitfall": "reset endpoint ต้องใช้เฉพาะ test environment; อย่าปล่อยให้ผู้ใช้จริงล้างข้อมูลได้",
    "source": "https://playwright.dev/docs/writing-tests",
    "origin": {
      "file": "src/07-api-tests.spec.js",
      "href": "../src/07-api-tests.spec.js",
      "before": "import { test, expect } จาก @playwright/test; request เป็น fixture ที่ Playwright ส่งให้ callback; config เปิด server พร้อม NODE_ENV=test"
    },
    "examples": [
      {
        "label": "ล้างข้อมูลก่อน test",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest.beforeEach(async ({ request }) => {\n  const response = await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  expect(response.status()).toBe(200);\n});\ntest('เริ่มจากรายการว่าง', async ({ request }) => {\n  const response = await request.get('/api/bookings');\n  expect((await response.json()).bookings).toEqual([]);\n});",
        "expected": "ก่อนแต่ละ test reset ได้ 200 แล้วข้อมูลเริ่มว่าง"
      },
      {
        "label": "จัดกลุ่ม",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest.describe('booking conflicts', () => {\n  test('ช่วงทับกันถูกปฏิเสธ', async ({ request }) => {\n    const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n    await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n    await request.post('/api/bookings', { data:booking });\n    const response = await request.post('/api/bookings', { data:{ ...booking, start:'09:30', end:'10:30' } });\n    expect(response.status()).toBe(409);\n  });\n});",
        "expected": "describe รวม test; ภายใน test ต้องส่ง request จริงและมี assertion ไม่ปล่อย /* ... */"
      }
    ]
  },
  {
    "id": "09-09",
    "chapter": "9",
    "group": "Playwright · API",
    "name": "request.get() / post() / put() / delete()",
    "meaning": "ส่ง HTTP จาก test โดยไม่ต้องเปิด browser เพื่อทดสอบ API contract",
    "when": "ตรวจ CRUD, validation, conflict และการลบ",
    "how": "APIRequestContext ส่ง HTTP ตรงจาก test โดย request.get/post/put/delete จึงตรวจ backend ได้โดยไม่ต้องคลิกหน้าเว็บ",
    "inputOutput": "ส่ง path, data หรือ form ตามชนิด request แล้วได้ APIResponse กลับมา ควรเริ่มจาก status ก่อนอ่าน JSON และตรวจข้อมูลหลังทำงานอีกครั้ง",
    "pitfall": "request.post ใช้ data สำหรับ JSON และ form สำหรับ URL-encoded; ตรวจ response ทุกครั้ง",
    "source": "https://playwright.dev/docs/api-testing",
    "origin": {
      "file": "src/07-api-tests.spec.js",
      "href": "../src/07-api-tests.spec.js",
      "before": "ทั้งสองตัวอย่างนำเข้า test/expect และรับ request fixture; ตัวอย่างแรกใช้ระบบจองใน src ส่วนตัวอย่างที่สองใช้ Course API ใน Lab7 ซึ่งต้องเปิด server Lab7 และตั้ง baseURL ให้ตรง"
    },
    "examples": [
      {
        "label": "GET และ POST ระบบจอง",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('สร้างแล้วอ่านรายการ', async ({ request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  const created = await request.post('/api/bookings', { data:booking });\n  expect(created.status()).toBe(201);\n  const list = await request.get('/api/bookings');\n  expect((await list.json()).bookings).toHaveLength(1);\n});",
        "expected": "รีเซ็ตข้อมูลก่อน POST ระบบจอง แล้ว GET ตรวจว่ามีหนึ่งรายการ"
      },
      {
        "label": "PUT และ DELETE ระบบรายวิชา",
        "kind": "external",
        "code": "import { test, expect } from '@playwright/test';\ntest('แก้แล้วลบรายวิชา', async ({ request }) => {\n  const created = await request.post('/api/courses', { data:{ name:'Web', credits:3 } });\n  expect(created.status()).toBe(201);\n  const { id } = await created.json();\n  const updated = await request.put(`/api/courses/${id}`, { data:{ name:'Web II', credits:4 } });\n  expect(updated.status()).toBe(200);\n  const deleted = await request.delete(`/api/courses/${id}`);\n  expect(deleted.status()).toBe(204);\n});",
        "expected": "สร้าง course ก่อน ดึง ID จาก response แล้ว PUT และ DELETE ด้วย ID เดียวกัน"
      }
    ]
  },
  {
    "id": "09-10",
    "chapter": "9",
    "group": "Playwright · API",
    "name": "response.status() / json() / ok()",
    "meaning": "อ่าน HTTP status และ body ของ response ที่ Playwright request ส่งกลับ",
    "when": "Assert API response หลัง request",
    "how": "response.status() คืนเลข status; response.ok() คืน boolean ว่าอยู่ช่วงสำเร็จ; response.json() อ่าน body เป็น object/array",
    "inputOutput": "await response.json() เฉพาะเมื่อมี JSON body; 204 ไม่มี body ตรวจ status และ GET ซ้ำแทน",
    "pitfall": "อย่าเรียก json() กับ 204 ที่ไม่มี body; status ถูกแต่ state อาจผิด ต้อง GET ตรวจซ้ำ",
    "source": "https://playwright.dev/docs/api-testing",
    "origin": {
      "file": "src/07-api-tests.spec.js",
      "href": "../src/07-api-tests.spec.js",
      "before": "ตัวอย่างนำเข้า test/expect และประกาศ booking ภายใน test; request เป็น Playwright fixture จาก callback"
    },
    "examples": [
      {
        "label": "status และ JSON",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('สร้างแล้วตรวจ response', async ({ request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  const response = await request.post('/api/bookings', { data:booking });\n  expect(response.ok()).toBe(true);\n  expect(response.status()).toBe(201);\n  expect(await response.json()).toMatchObject({ booking });\n});",
        "expected": "response.ok เป็น true, status=201 และ JSON มี booking ที่ server สร้าง"
      },
      {
        "label": "DELETE 204",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ลบโดยไม่มี body', async ({ request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  const created = await request.post('/api/bookings', { data:booking });\n  const { booking: saved } = await created.json();\n  const response = await request.delete(`/api/bookings/${saved.id}`);\n  expect(response.status()).toBe(204); // ไม่เรียก response.json()\n});",
        "expected": "สร้าง booking ก่อนเพื่อได้ ID จริง แล้ว DELETE จะตอบ 204 โดยไม่มี JSON body"
      }
    ]
  },
  {
    "id": "09-11",
    "chapter": "9",
    "group": "Playwright · API",
    "name": "ตรวจ state หลัง 400 / 409 / DELETE",
    "meaning": "ส่ง request ติดตามผลเพื่อพิสูจน์ว่าข้อมูลเปลี่ยนหรือไม่เปลี่ยนตามข้อกำหนด",
    "when": "โจทย์ที่ response อย่างเดียวไม่พอ",
    "how": "ผลตอบกลับหนึ่งครั้งอาจดูถูกต้องแต่ state ผิดได้ จึงส่ง GET ตามหลัง POST ที่ถูกปฏิเสธหรือ DELETE ที่สำเร็จเพื่อดูข้อมูลจริง",
    "inputOutput": "กรณี 400/409 จำนวนและข้อมูลต้องคงเดิม; หลัง DELETE GET ID เดิมควรได้ 404 ตาม contract ที่กำหนด",
    "pitfall": "API อาจตอบ error ถูกแต่ยังบันทึกข้อมูลผิดพลาดไปแล้ว",
    "source": "",
    "origin": {
      "file": "src/07-api-tests.spec.js",
      "href": "../src/07-api-tests.spec.js",
      "before": "ทั้งสองตัวอย่าง reset store ก่อน; request มาจาก fixture; booking ถูกประกาศก่อนใช้ และ ID ลบมาจาก response ของ POST"
    },
    "examples": [
      {
        "label": "หลัง conflict",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('409 แล้วรายการไม่เพิ่ม', async ({ request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  await request.post('/api/bookings', { data:booking });\n  const overlap = { ...booking, start:'09:30', end:'10:30' };\n  const conflict = await request.post('/api/bookings', { data:overlap });\n  expect(conflict.status()).toBe(409);\n  const list = await request.get('/api/bookings');\n  expect((await list.json()).bookings).toHaveLength(1);\n});",
        "expected": "POST overlap ได้ 409 และ GET list ยังมีหนึ่งรายการ"
      },
      {
        "label": "หลัง DELETE",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ลบแล้วรายการเป็นศูนย์', async ({ request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  const created = await request.post('/api/bookings', { data:booking });\n  const { booking: saved } = await created.json();\n  expect((await request.delete(`/api/bookings/${saved.id}`)).status()).toBe(204);\n  const list = await request.get('/api/bookings');\n  expect((await list.json()).bookings).toHaveLength(0);\n});",
        "expected": "DELETE ID ที่สร้างจริงได้ 204 และ GET list เหลือศูนย์"
      }
    ]
  },
  {
    "id": "09-12",
    "chapter": "9",
    "group": "Playwright · Browser",
    "name": "page.goto() / page.url()",
    "meaning": "เปิดหน้าเว็บใน browser test และอ่าน URL ปัจจุบัน",
    "when": "เริ่ม user journey หรือยืนยันว่าลิงก์พาไปหน้าถูกต้อง",
    "how": "page.goto(url) เปิดหน้าใน browser test; page.url() อ่าน URL ปัจจุบัน โดย page ใช้ browser context แยกสำหรับ test",
    "inputOutput": "ใช้ absolute URL หรือกำหนด baseURL แล้วใช้ path เช่น /login; หลัง redirect ตรวจ URL หรือ locator บนหน้าปลายทางตามสิ่งที่โจทย์ต้องการ",
    "pitfall": "ถ้าใช้ relative URL ต้องตั้ง baseURL ใน config ก่อน",
    "source": "https://playwright.dev/docs/writing-tests",
    "origin": {
      "file": "src/07-e2e-tests.spec.js",
      "href": "../src/07-e2e-tests.spec.js",
      "before": "page เป็น fixture จาก test callback; baseURL ใน playwright.config.js ชี้ server ที่เสิร์ฟ index.html และ demo.html"
    },
    "examples": [
      {
        "label": "เปิดหน้าเดโม",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('เปิดหน้าเดโม', async ({ page }) => {\n  await page.goto('/demo.html');\n  expect(page.url()).toContain('/demo.html');\n  await expect(page.getByRole('heading', { name:'จองห้องประชุม' })).toBeVisible();\n});",
        "expected": "goto เปิด demo.html แล้ว page.url() มีพาธนี้; heading จองห้องประชุมมองเห็น"
      },
      {
        "label": "คลิกลิงก์แล้วดู URL",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('เปิดเดโมจากหน้าคู่มือ', async ({ page }) => {\n  await page.goto('/index.html');\n  await page.getByRole('link', { name:'ลองแอปจองห้อง' }).click();\n  await expect(page).toHaveURL(/demo\\.html$/);\n});",
        "expected": "คลิกลิงก์จาก index.html ไป demo.html แล้ว toHaveURL รอ URL ใหม่"
      }
    ]
  },
  {
    "id": "09-13",
    "chapter": "9",
    "group": "Playwright · Locator",
    "name": "getByRole() / getByLabel() / getByText()",
    "meaning": "หา element ตามสิ่งที่ผู้ใช้หรือ screen reader รับรู้",
    "when": "คลิกปุ่ม กรอก form หรือยืนยันข้อความ",
    "how": "getByRole เลือกตาม semantic role และชื่อที่ผู้ใช้เห็น; getByLabel ผูกกับ label ของ input; getByText หา element จากข้อความ",
    "inputOutput": "locator ยังไม่คลิกหรืออ่านทันที ต้องต่อ action/assertion เช่น .click() หรือ expect(locator).toBeVisible() หาก match หลายตัวให้เจาะชื่อหรือส่วนของหน้าเพิ่ม",
    "pitfall": "ชื่อ role/label ต้องตรงจริง ถ้าจับได้หลายตัว locator จะไม่รู้ว่าควรใช้ตัวไหน",
    "source": "https://playwright.dev/docs/locators",
    "origin": {
      "file": "src/07-e2e-tests.spec.js",
      "href": "../src/07-e2e-tests.spec.js",
      "before": "page มาจาก test callback; label วันที่, ปุ่มจองห้อง และข้อความคำอธิบายมีจริงใน src/demo.html"
    },
    "examples": [
      {
        "label": "ปุ่มและช่องกรอก",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('หาช่องและปุ่มตามชื่อที่เห็น', async ({ page }) => {\n  await page.goto('/demo.html');\n  await page.getByLabel('วันที่').fill('2026-11-16');\n  await expect(page.getByRole('button', { name:'จองห้อง' })).toBeVisible();\n});",
        "expected": "getByLabel เลือกช่องวันที่; getByRole เลือกปุ่มจากชื่อที่ผู้ใช้เห็น"
      },
      {
        "label": "ข้อความ",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('หาคำอธิบายบนหน้า', async ({ page }) => {\n  await page.goto('/demo.html');\n  await expect(page.getByText('แสดงรายการของวันที่เลือก', { exact:false })).toBeVisible();\n});",
        "expected": "getByText เลือกข้อความคำอธิบายที่มีอยู่จริงบนหน้า"
      }
    ]
  },
  {
    "id": "09-14",
    "chapter": "9",
    "group": "Playwright · Locator",
    "name": "getByTestId() / locator().filter()",
    "meaning": "หา element ด้วย test ID หรือจำกัดรายการที่ข้อความตรง",
    "when": "element หลายตัวหน้าตาเหมือนกันและ role/label ไม่พอ",
    "how": "getByTestId อ่าน data-testid ที่ตั้งไว้; locator().filter({ hasText }) จำกัด element ในชุดที่คล้ายกันให้เหลือรายการที่ต้องการ",
    "inputOutput": "เหมาะเมื่อหลายแถวมีปุ่ม \"ลบ\" เหมือนกัน: หาแถวที่มีชื่อก่อน แล้วค่อยหาปุ่มในแถวนั้น หลีกเลี่ยง index ที่เปลี่ยนได้",
    "pitfall": "อย่าใช้ nth() เพียงเพราะสะดวกถ้าสามารถระบุรายการด้วยชื่อหรือข้อความได้",
    "source": "https://playwright.dev/docs/locators",
    "origin": {
      "file": "src/demo.html + 07-e2e-tests.spec.js",
      "href": "../src/demo.html",
      "before": "demo.html กำหนด data-testid=\"booking-count\"; booking-demo.js สร้าง li พร้อมปุ่มยกเลิก; ตัวอย่างสองสร้าง booking ก่อนแล้วกรองแถว"
    },
    "examples": [
      {
        "label": "test ID ของจำนวนรายการ",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('เริ่มจากศูนย์รายการ', async ({ page, request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  await page.goto('/demo.html');\n  await expect(page.getByTestId('booking-count')).toHaveText('0 รายการ');\n});",
        "expected": "หลัง reset และเปิดหน้า ตัวนับแสดง 0 รายการ"
      },
      {
        "label": "เลือกแถวก่อนกดยกเลิก",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ยกเลิกเฉพาะห้อง A', async ({ page, request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  await request.post('/api/bookings', { data:booking });\n  await page.goto('/demo.html');\n  await page.getByLabel('วันที่').fill(booking.date);\n  const item = page.getByRole('listitem').filter({ hasText:'ห้อง A: 09:00–10:00' });\n  await item.getByRole('button', { name:/ยกเลิกห้อง A/ }).click();\n  await expect(page.getByTestId('booking-count')).toHaveText('0 รายการ');\n});",
        "expected": "filter เจาะรายการห้อง A ช่วง 09:00–10:00 แล้วคลิกยกเลิกเฉพาะรายการนั้น"
      }
    ]
  },
  {
    "id": "09-15",
    "chapter": "9",
    "group": "Playwright · Actions",
    "name": "fill() / selectOption() / click() / press()",
    "meaning": "จำลองการกรอกข้อมูล เลือก option คลิก และกดแป้นพิมพ์",
    "when": "ทดสอบเส้นทางผู้ใช้ผ่าน form",
    "how": "fill(value) แทนข้อความเดิมใน input; selectOption(value) เลือก option; click() คลิก; press(key) ส่งปุ่มคีย์บอร์ด",
    "inputOutput": "เรียกกับ locator ที่ระบุ element ชัดเจน แล้ว assert ผลหลัง action Playwright รอ element ให้พร้อมในหลายกรณี แต่ไม่ได้รู้ว่าผลธุรกิจถูกต้อง",
    "pitfall": "fill() เป็นการแทนค่าเดิม ส่วน click() อาจรอ element ให้พร้อมอัตโนมัติ",
    "source": "https://playwright.dev/docs/writing-tests",
    "origin": {
      "file": "src/demo.html + 07-e2e-tests.spec.js",
      "href": "../src/demo.html",
      "before": "label ห้อง/วันที่/เวลาเริ่ม/เวลาจบ และปุ่มจองห้องอยู่ใน demo.html; page มาจาก test callback"
    },
    "examples": [
      {
        "label": "กรอกและจองห้อง",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('กรอกฟอร์มจองห้อง', async ({ page, request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  await page.goto('/demo.html');\n  await page.getByLabel('ห้อง', { exact:true }).selectOption('A');\n  await page.getByLabel('วันที่').fill('2026-11-16');\n  await page.getByLabel('เวลาเริ่ม').fill('09:00');\n  await page.getByLabel('เวลาจบ').fill('10:00');\n  await page.getByRole('button', { name:'จองห้อง' }).click();\n  await expect(page.getByRole('status')).toContainText('จองสำเร็จ');\n});",
        "expected": "กรอกครบแล้วกดจอง status แสดงข้อความจองสำเร็จ"
      },
      {
        "label": "เลือกห้องแล้วกด Tab",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ใช้แป้นพิมพ์กับฟอร์ม', async ({ page }) => {\n  await page.goto('/demo.html');\n  const room = page.getByLabel('ห้อง', { exact:true });\n  await room.selectOption('A');\n  await room.press('Tab');\n  await expect(page.getByLabel('วันที่')).toBeFocused();\n});",
        "expected": "เลือกห้อง A แล้วกด Tab จาก select ห้องไปช่องวันที่ และใช้ toBeFocused ตรวจลำดับโฟกัส"
      }
    ]
  },
  {
    "id": "09-16",
    "chapter": "9",
    "group": "Playwright · Assertions",
    "name": "toBeVisible() / toHaveText() / toContainText()",
    "meaning": "ยืนยันสิ่งที่ผู้ใช้เห็น โดย Playwright รอผลที่คาดได้ระยะหนึ่ง",
    "when": "หน้าเว็บอัปเดตหลัง fetch หรือ redirect",
    "how": "Playwright locator assertions รอให้เงื่อนไขตรงภายใน timeout: toBeVisible ตรวจมองเห็น, toHaveText ตรวจข้อความทั้งก้อน, toContainText ตรวจว่ามีบางส่วน",
    "inputOutput": "ใช้ await expect(locator).toHaveText(...) หลัง fetch/DOM เปลี่ยน ถ้าไม่ผ่านให้ดูว่าข้อความจริงผิดหรือ locator จับ element ผิด",
    "pitfall": "อย่าอ่าน textContent แล้ว assert ทันทีถ้า UI ยังโหลดอยู่; ใช้ locator assertion ที่รอได้",
    "source": "https://playwright.dev/docs/writing-tests",
    "origin": {
      "file": "src/07-e2e-tests.spec.js",
      "href": "../src/07-e2e-tests.spec.js",
      "before": "page และ request เป็น Playwright fixtures; demo.html มี role=status และ data-testid=booking-count"
    },
    "examples": [
      {
        "label": "ข้อความสำเร็จและจำนวน",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('หน้าแสดงผลหลังจอง', async ({ page, request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  await page.goto('/demo.html');\n  await page.getByLabel('ห้อง', { exact:true }).selectOption('A');\n  await page.getByLabel('วันที่').fill('2026-11-16');\n  await page.getByRole('button', { name:'จองห้อง' }).click();\n  await expect(page.getByRole('status')).toContainText('จองสำเร็จ');\n  await expect(page.getByTestId('booking-count')).toHaveText('1 รายการ');\n});",
        "expected": "หลังจอง toContainText รอข้อความจองสำเร็จ และ toHaveText รอ 1 รายการ"
      },
      {
        "label": "หัวข้อแสดงจริง",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('หน้าเดโมมีหัวข้อ', async ({ page }) => {\n  await page.goto('/demo.html');\n  await expect(page.getByRole('heading', { name:'จองห้องประชุม' })).toBeVisible();\n});",
        "expected": "หน้า demo.html มี heading จองห้องประชุมจริง จึงผ่าน toBeVisible"
      }
    ]
  },
  {
    "id": "09-17",
    "chapter": "9",
    "group": "Playwright · Assertions",
    "name": "toHaveCount() / toBeEnabled() / toHaveURL()",
    "meaning": "ตรวจจำนวน element สถานะปุ่ม และ URL หลังทำงาน",
    "when": "รายการเพิ่ม/ลดหรือการเปลี่ยนหน้า",
    "how": "toHaveCount(n) รอจำนวน element; toBeEnabled() ตรวจปุ่มใช้งานได้; toHaveURL(url) ตรวจการนำทาง",
    "inputOutput": "เลือก assertion ตามพฤติกรรมที่โจทย์สั่ง เช่นกดบันทึกแล้วมีแถวเพิ่มหนึ่งแถวและไปหน้า /success ไม่ใช่ตรวจแค่ว่าคลิกได้",
    "pitfall": "ตรวจ count บนหน้าคู่กับ API state เมื่อโจทย์ต้องยืนยันว่าบันทึกจริง",
    "source": "https://playwright.dev/docs/writing-tests",
    "origin": {
      "file": "src/07-e2e-tests.spec.js",
      "href": "../src/07-e2e-tests.spec.js",
      "before": "ตัวอย่างแรกสร้างสอง booking ห้องต่างกันก่อนเปิดหน้า; ตัวอย่างที่สองเปิดหน้าเดโมแล้วตรวจปุ่ม/URL"
    },
    "examples": [
      {
        "label": "จำนวนรายการหลังสร้างสองครั้ง",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('รายการจองมีสองรายการ', async ({ page, request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  await request.post('/api/bookings', { data:booking });\n  await request.post('/api/bookings', { data:{ ...booking, room:'B' } });\n  await page.goto('/demo.html');\n  await page.getByLabel('วันที่').fill(booking.date);\n  await expect(page.locator('#booking-list').getByRole('listitem')).toHaveCount(2);\n});",
        "expected": "รายการใน #booking-list มีสอง li จึงผ่าน toHaveCount(2)"
      },
      {
        "label": "ปุ่มพร้อมใช้และ URL",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ฟอร์มพร้อมใช้บนหน้าเดโม', async ({ page }) => {\n  await page.goto('/demo.html');\n  await expect(page.getByRole('button', { name:'จองห้อง' })).toBeEnabled();\n  await expect(page).toHaveURL(/demo\\.html$/);\n});",
        "expected": "ปุ่มจองห้องใช้งานได้และ URL ลงท้าย demo.html"
      }
    ]
  },
  {
    "id": "09-18",
    "chapter": "9",
    "group": "Playwright · Config",
    "name": "baseURL / webServer / projects / workers / trace",
    "meaning": "ตั้งค่าที่อยู่ server, วิธีเปิด server, ชนิด test, การรันขนาน และ trace",
    "when": "เตรียมโปรเจกต์ Playwright ก่อนรัน API/E2E",
    "how": "baseURL ทำให้ใช้ path สั้น; webServer ให้ Playwright เปิด server; projects กำหนด browser/ชุดทดสอบ; workers กำหนดจำนวนงานขนาน; trace เก็บหลักฐานการรัน",
    "inputOutput": "ค่าพวกนี้อยู่ใน playwright.config.js ถ้าใช้ข้อมูลร่วมกันและ reset ระหว่าง test การรันหลาย worker อาจชนกัน จึงต้องแยกข้อมูลหรือจำกัด worker",
    "pitfall": "ถ้า test ใช้ in-memory store ร่วมกัน อย่ารันขนานจน reset ของ test หนึ่งลบข้อมูลอีก test",
    "source": "https://playwright.dev/docs/test-configuration",
    "origin": {
      "file": "src/playwright.config.js",
      "href": "../src/playwright.config.js",
      "before": "config จริงใน src import defineConfig และ devices จาก @playwright/test; server ตัวอย่างฟัง 127.0.0.1:4173 และมี /api/health"
    },
    "examples": [
      {
        "label": "ค่าหลัก",
        "kind": "config",
        "code": "import { defineConfig } from '@playwright/test';\nexport default defineConfig({\n  testDir: '.',\n  use:{ baseURL:'http://127.0.0.1:4173', trace:'retain-on-failure' },\n  workers:1,\n  webServer:{ command:'node 03-express-booking-api.js', url:'http://127.0.0.1:4173/api/health', env:{ NODE_ENV:'test', PORT:'4173' } }\n});",
        "expected": "baseURL ให้ test ใช้ path สั้น; webServer เปิด server; workers=1 ลดการชนของ in-memory store"
      },
      {
        "label": "แยก API กับ browser",
        "kind": "config",
        "code": "import { defineConfig, devices } from '@playwright/test';\nexport default defineConfig({\n  testDir: '.', workers:1,\n  use:{ baseURL:'http://127.0.0.1:4173', trace:'retain-on-failure' },\n  projects:[\n    { name:'api', testMatch:'07-api-tests.spec.js' },\n    { name:'chromium', testMatch:'07-e2e-tests.spec.js', use:{ ...devices['Desktop Chrome'] } }\n  ],\n  webServer:{ command:'node 03-express-booking-api.js', url:'http://127.0.0.1:4173/api/health', env:{ NODE_ENV:'test', PORT:'4173' } }\n});",
        "expected": "projects แยกไฟล์ API กับ browser; ค่าตัวอย่างต้องอยู่ภายใน defineConfig ไม่ใช่วางเดี่ยว ๆ"
      }
    ]
  },
  {
    "id": "09-19",
    "chapter": "9",
    "group": "CLI · Playwright",
    "name": "npx playwright install chromium / test",
    "meaning": "ติดตั้ง browser ที่ Playwright ใช้และรัน test ตาม config",
    "when": "เริ่มทดสอบ browser หรือหลังติดตั้งแพ็กเกจใหม่",
    "how": "npx playwright install chromium ดาวน์โหลด browser ที่เครื่องมือใช้; npx playwright test อ่าน config ค้นไฟล์ .spec และรัน test",
    "inputOutput": "ต้องติดตั้ง @playwright/test ก่อน ดูรายงานผ่าน terminal ถ้าไม่เจอ test ให้ตรวจชื่อไฟล์ testDir และตำแหน่ง config",
    "pitfall": "คำสั่ง test ต้องรันในโฟลเดอร์ที่มี playwright.config.js หรือระบุ --config",
    "source": "https://playwright.dev/docs/test-cli",
    "origin": {
      "file": "Terminal · labt2/src",
      "href": "../src/package.json",
      "before": "เปิด Terminal ที่ labt2/src ซึ่งมี playwright.config.js และ @playwright/test; run-playwright-tests.js ใน package รองรับ npm run test:api/e2e"
    },
    "examples": [
      {
        "label": "ครั้งแรก",
        "kind": "command",
        "code": "cd labt2/src\nnpm install\nnpx playwright install chromium\nnpx playwright test",
        "expected": "ติดตั้ง Chromium ครั้งแรกแล้ว npx playwright test รันชุดตาม config"
      },
      {
        "label": "เลือกโปรเจกต์หรือไฟล์",
        "kind": "command",
        "code": "cd labt2/src\nnpx playwright test --project=api\nnpx playwright test 07-e2e-tests.spec.js",
        "expected": "--project=api รันเฉพาะ API; ชื่อไฟล์ต้องตรงกับที่ config ใช้"
      }
    ]
  },
  {
    "id": "09-20",
    "chapter": "9",
    "group": "CLI · Playwright",
    "name": "--grep / --headed / --workers=1",
    "meaning": "รันเฉพาะ test ตามชื่อ เปิด browser ให้เห็น หรือจำกัด worker",
    "when": "ไล่แก้ test เดียวหรือ server ใช้ state ร่วมกัน",
    "how": "--grep กรอง test จากชื่อด้วย regex; --headed เปิดหน้าต่าง browser ให้เห็น; --workers=1 รันทีละ worker",
    "inputOutput": "ใช้ --grep เพื่อลองกรณีที่ล้มเร็วขึ้น แล้วรันทั้งชุดอีกครั้ง --workers=1 ช่วยตรวจปัญหา test แย่ง state แต่ควรแก้การแยกข้อมูลด้วย",
    "pitfall": "ชื่อ test ใน --grep ใช้รูปแบบ regular expression; --headed ไม่ได้แทน assertion",
    "source": "https://playwright.dev/docs/test-cli",
    "origin": {
      "file": "Terminal · labt2/src",
      "href": "../src/playwright.config.js",
      "before": "ต้องมี Playwright tests ที่มีชื่อ test ตรงคำค้น และ server ตาม config เปิดได้"
    },
    "examples": [
      {
        "label": "เลือกชื่อ test",
        "kind": "command",
        "code": "cd labt2/src\nnpx playwright test -g \"ช่วงทับกัน\"",
        "expected": "-g เลือก test ชื่อที่ match; ถ้าไม่พบจะรายงาน no tests found"
      },
      {
        "label": "ดู browser และป้องกัน shared state ชนกัน",
        "kind": "command",
        "code": "npx playwright test --headed --workers=1",
        "expected": "--headed เปิด browser ให้เห็น; --workers=1 จำกัดการรันขนานแต่ไม่ได้แก้ test ที่พึ่ง state กัน"
      }
    ]
  },
  {
    "id": "09-21",
    "chapter": "9",
    "group": "CLI · Playwright",
    "name": "--ui / --debug / codegen",
    "meaning": "เปิด UI Mode, Inspector หรือบันทึกการคลิกเพื่อช่วยสร้าง test เริ่มต้น",
    "when": "test ล้มและอยากดูขั้นตอน หรือเริ่มหา locator",
    "how": "--ui เปิดหน้าจอเลือกและรัน test; --debug เปิด Inspector พร้อมหยุดดูทีละขั้น; codegen บันทึกการกระทำเป็นโค้ดตัวตั้งต้น",
    "inputOutput": "codegen ช่วยหา locator แต่ test ที่ได้ยังต้องใส่ expected result และจัดข้อมูลตั้งต้นเอง อย่าถือว่าคลิกครบคือ test ครบ",
    "pitfall": "codegen เป็นจุดเริ่มต้น ต้องแก้ assertion และ test data ให้ตรง requirement เอง",
    "source": "https://playwright.dev/docs/test-cli",
    "origin": {
      "file": "Terminal · labt2/src",
      "href": "../src/playwright.config.js",
      "before": "มี Playwright config และ test อยู่ใน labt2/src; codegen ต้องชี้ URL ที่ server กำลังเปิดจริง"
    },
    "examples": [
      {
        "label": "ดูแบบโต้ตอบ",
        "kind": "command",
        "code": "npx playwright test --ui\nnpx playwright test --debug",
        "expected": "--ui เปิด UI Mode; --debug หยุดดู action ทีละขั้น"
      },
      {
        "label": "ช่วยหา locator",
        "kind": "command",
        "code": "cd labt2/src\nnpm run start\n# เปิด Terminal อีกหน้าต่าง\nnpx playwright codegen http://127.0.0.1:4173/demo.html",
        "expected": "codegen สร้างโค้ด locator/actions จากการคลิก; ต้องเพิ่ม expected result และจัด test data เอง"
      }
    ]
  },
  {
    "id": "09-22",
    "chapter": "9",
    "group": "CLI · Playwright",
    "name": "--trace on / show-report / show-trace",
    "meaning": "บันทึกและเปิดข้อมูลการรันเพื่อดู action, DOM, Network และ console",
    "when": "E2E ล้มแล้วไม่รู้ว่าผิดที่หน้าเว็บหรือ API",
    "how": "--trace on ให้บันทึก trace; show-report เปิดรายงาน HTML; show-trace เปิดไฟล์ trace เพื่อดู action, DOM snapshot, network และ error",
    "inputOutput": "เริ่มดู step แรกที่ล้มแล้วเทียบค่าจริงกับที่คาด ถ้า API 500 ให้ดู server log; ถ้า locator ผิดให้ดู DOM snapshot",
    "pitfall": "trace เป็นหลักฐานช่วยสืบ ไม่ใช่ผลพิสูจน์แทน assertion ใน test",
    "source": "https://playwright.dev/docs/trace-viewer",
    "origin": {
      "file": "Terminal · labt2/src",
      "href": "../src/playwright.config.js",
      "before": "รัน Playwright จาก labt2/src และมี test ที่ล้ม; config จริงตั้ง trace retain-on-failure ไว้แล้ว"
    },
    "examples": [
      {
        "label": "บันทึก trace และดูรายงาน",
        "kind": "command",
        "code": "npx playwright test --trace on\nnpx playwright show-report",
        "expected": "report/trace ช่วยดู action ที่ล้ม; การรัน --trace on เก็บทุก test และใช้พื้นที่เพิ่ม"
      },
      {
        "label": "เปิด trace ไฟล์หนึ่ง",
        "kind": "command",
        "code": "npx playwright show-trace path/to/trace.zip",
        "expected": "show-trace ต้องส่งพาธ trace.zip ที่มีอยู่จริงจาก test-results"
      }
    ]
  },
  {
    "id": "09-23",
    "chapter": "9",
    "group": "Test design",
    "name": "Equivalence partitioning",
    "meaning": "แบ่ง input เป็นกลุ่มที่คาดว่าจะให้ผลเหมือนกัน แล้วเลือกตัวแทนแต่ละกลุ่ม",
    "when": "โจทย์มีค่าจำนวนมากแต่เวลาเขียน test จำกัด",
    "how": "แบ่ง input ที่ควรได้ผลแบบเดียวกันเป็นกลุ่ม เช่น valid, ว่าง, ชนิดผิด, รูปแบบผิด แล้วเลือกตัวแทนจากแต่ละกลุ่ม",
    "inputOutput": "credits 1–6 คือกลุ่มผ่าน ส่วน 0, 7, \"abc\" และไม่มีค่าเป็นคนละกลุ่มความผิดพลาด จึงควรมี test ที่พิสูจน์แต่ละกฎ",
    "pitfall": "อย่าทดสอบแต่ค่าปกติ; ต้องมี missing, type ผิด และความสัมพันธ์ระหว่าง field ผิด",
    "source": "",
    "origin": {
      "file": "บท 9 · ออกแบบ test",
      "href": "../src/06-unit-tests.test.js",
      "before": "นี่เป็นตารางคิดก่อนเขียนโค้ด ไม่ใช่ JavaScript ที่นำไปรันทันที; ใช้กฎเวลาใน 02-booking-rules.js"
    },
    "examples": [
      {
        "label": "เวลาเริ่มกับเวลาจบ",
        "kind": "plan",
        "code": "valid: 09:00 < 10:00\ninvalid A: 10:00 = 10:00\ninvalid B: 11:00 > 10:00\ninvalid C: start ไม่มีค่า",
        "expected": "เลือกตัวแทน valid และ invalid แต่ละกลุ่มแล้วเขียน assertion ตามผลที่คาด"
      },
      {
        "label": "credits",
        "kind": "plan",
        "code": "valid: 1–6\ninvalid: 0, 7, 2.5, \"3\", null",
        "expected": "credits 1–6 จาก schema Lab7; 0/7/2.5/string/null เป็นกลุ่มที่ต้องตรวจตาม contract"
      }
    ]
  },
  {
    "id": "09-24",
    "chapter": "9",
    "group": "Test design",
    "name": "Boundary value analysis",
    "meaning": "ตรวจค่าตรงขอบและใกล้ขอบที่มีโอกาสเขียน < หรือ <= ผิด",
    "when": "ช่วงเวลา ค่าต่ำสุด/สูงสุด ความยาวข้อความ และวันในปฏิทิน",
    "how": "ทดสอบค่าตรงขอบและข้างขอบ เพราะข้อผิดพลาดมักเป็นการใช้ < แทน <= หรือกลับกัน",
    "inputOutput": "ถ้ารับ 1–6 ให้ลอง 0, 1, 6, 7; ถ้าเวลาใหม่เริ่มตรงเวลาจบเดิม ต้องตัดสินจากกฎว่า \"แตะขอบ\" ถือว่าทับหรือไม่",
    "pitfall": "ถ้าโจทย์ไม่ได้กำหนดระยะจอง 30–120 นาที อย่าเพิ่มกฎนี้เองเพราะสไลด์ใช้เป็นเพียงตัวอย่าง",
    "source": "",
    "origin": {
      "file": "บท 9 · ออกแบบ test",
      "href": "../src/06-unit-tests.test.js",
      "before": "นี่คือกรณีขอบของกฎ overlaps แบบช่วง [start,end) และ CHECK credits ใน Lab7"
    },
    "examples": [
      {
        "label": "จุดจบ 10:00",
        "kind": "plan",
        "code": "เริ่มใหม่ 09:59 → ทับ\nเริ่มใหม่ 10:00 → ไม่ทับ\nเริ่มใหม่ 10:01 → ไม่ทับ",
        "expected": "09:59 ทับ แต่ 10:00 ติดขอบพอดีไม่ทับ; Unit test ตรวจผล true/false"
      },
      {
        "label": "credits 1–6",
        "kind": "plan",
        "code": "ลอง 0, 1, 6, 7 แล้วตรวจ 400/201 ตาม requirement",
        "expected": "0 และ 7 ควรถูกปฏิเสธ; 1 และ 6 ควรผ่านตามกฎ credits 1–6"
      }
    ]
  },
  {
    "id": "09-25",
    "chapter": "9",
    "group": "Test design",
    "name": "Decision table",
    "meaning": "เขียนตารางเงื่อนไขหลายตัวกับผลที่คาด เพื่อไม่พลาด combination",
    "when": "กฎจองที่ขึ้นกับห้อง วัน และเวลาพร้อมกัน",
    "how": "เขียนแต่ละเงื่อนไขเป็น column และผลที่ควรได้เป็นอีก column เพื่อเห็นชุดเงื่อนไขที่ยังไม่เคยลอง",
    "inputOutput": "จองห้องต้องมองทั้งห้อง วัน และช่วงเวลา: ห้องต่างกันอาจไม่ชน แม้เวลาตรงกัน; ห้องเดียวกันแต่วันต่างกันก็อาจไม่ชน",
    "pitfall": "ถ้าดูแค่เวลาโดยไม่ดูห้องหรือวัน test จะไม่ครอบคลุมกฎจริง",
    "source": "",
    "origin": {
      "file": "บท 9 · ตารางเงื่อนไข",
      "href": "../src/06-unit-tests.test.js",
      "before": "ตารางนี้เป็นแผน test ก่อนเขียนโค้ด; booking ต้องมี room, date, start, end"
    },
    "examples": [
      {
        "label": "ชุดทดสอบจอง",
        "kind": "plan",
        "code": "ห้องเดียวกัน + วันเดียวกัน + เวลาทับ → 409\nคนละห้อง + วันเดียวกัน + เวลาทับ → 201\nห้องเดียวกัน + คนละวัน + เวลาทับ → 201",
        "expected": "ห้อง/วัน/เวลาเป็นสามเงื่อนไขที่เปลี่ยนผล 201 หรือ 409"
      },
      {
        "label": "สถานะ login",
        "kind": "plan",
        "code": "มี session + มีสิทธิ์ → ผ่าน\nไม่มี session → 401/redirect login\nมี session + ไม่มีสิทธิ์ → 403",
        "expected": "login ตัวอย่างเป็นอีก flow: ต้องนิยาม session และสิทธิ์ก่อนตัดสิน 401/403"
      }
    ]
  },
  {
    "id": "09-26",
    "chapter": "9",
    "group": "Debugging",
    "name": "Network / Console / server log / psql",
    "meaning": "ไล่หาจุดที่ข้อมูลผิดจาก browser ถึง backend และ database",
    "when": "หน้าเว็บไม่แสดงผลหรือ API ตอบ 500",
    "how": "ไล่ข้อมูลตามทางเดิน: browser event → request ใน Network → response → server log → query/ฐานข้อมูล แล้วหา \"จุดแรก\" ที่ผลต่างจากที่คาด",
    "inputOutput": "ถ้า request ไม่ออก ให้ดู frontend/Console; ถ้าออกและได้ 500 ให้ดู backend log; ถ้าได้ 200 แต่หน้าไม่เปลี่ยน ให้ดู DOM update",
    "pitfall": "อย่าแก้ frontend ถ้า Network แสดงว่า API ล้มอยู่; อย่าแก้ SQL ถ้า API 200 แล้ว DOM ไม่อัปเดต",
    "source": "",
    "origin": {
      "file": "บท 9 · สืบบัค",
      "href": "../src/03-express-booking-api.js",
      "before": "ข้อความในตัวอย่างเป็นลำดับตรวจ ไม่ใช่คำสั่งที่วางใน Terminal; server log มาจาก process ที่รัน API"
    },
    "examples": [
      {
        "label": "API ตอบ 500",
        "kind": "plan",
        "code": "Network: ดู URL, method, status, response\nServer log: ดู error จาก pool.query()\npsql: ต่อฐานเดียวกันแล้วลอง SELECT",
        "expected": "ถ้า Network 500 ให้ดู error ฝั่ง server แล้วค่อยตรวจ SQL ใน psql"
      },
      {
        "label": "API 200 แต่หน้าไม่ขึ้น",
        "kind": "plan",
        "code": "Console: ดู JavaScript error\nตรวจ querySelector(), response.json(), renderCourses()",
        "expected": "ถ้า API 200 แต่หน้าไม่ขึ้น ให้ตรวจ Console และฟังก์ชัน render ที่ frontend เรียก"
      }
    ]
  },
  {
    "id": "09-27",
    "chapter": "9",
    "group": "Debugging",
    "name": "Trace Viewer / DOM snapshot",
    "meaning": "ดูภาพก่อนและหลัง action พร้อม network และ console ของ test ที่ล้ม",
    "when": "E2E assertion ไม่ผ่านหรือ locator หา element ไม่เจอ",
    "how": "Trace Viewer แสดงภาพก่อนหลัง action, DOM snapshot และข้อมูล request เพื่ออธิบายว่าขณะ test ล้ม browser เห็นอะไรจริง",
    "inputOutput": "ใช้ดู locator ที่จับผิดหรือหน้าโหลดไม่ทัน แล้วปรับเงื่อนไขรอให้ตรงพฤติกรรม อย่าเพิ่ม delay คงที่โดยไม่หาสาเหตุ",
    "pitfall": "ดู action ที่ล้มก่อน อย่าเพิ่ม waitForTimeout() โดยยังไม่รู้สาเหตุ",
    "source": "https://playwright.dev/docs/trace-viewer",
    "origin": {
      "file": "บท 9 · Playwright trace",
      "href": "../src/playwright.config.js",
      "before": "trace.zip ได้จาก test ที่ Playwright บันทึก; เปิดด้วย show-trace หลังรัน test"
    },
    "examples": [
      {
        "label": "รันแล้วเก็บ trace",
        "kind": "command",
        "code": "npx playwright test --trace retain-on-failure",
        "expected": "retain-on-failure เก็บ trace เมื่อ test ล้ม ไม่ต้องบันทึกทุกกรณี"
      },
      {
        "label": "สืบทีละจุด",
        "kind": "plan",
        "code": "เปิด trace → เลือก action ที่แดง → ดู DOM snapshot → ดู Network/Console → เทียบ expected กับ actual",
        "expected": "เลือก action สีแดง แล้วดู DOM/Network/Console เพื่อหาจุดแรกที่ผลผิด"
      }
    ]
  },
  {
    "id": "09-28",
    "chapter": "9",
    "group": "Quality",
    "name": "Accessibility / Security checks",
    "meaning": "ตรวจคุณภาพที่ functional test อาจไม่ครอบคลุม เช่น label, keyboard, validation และสิทธิ์",
    "when": "เมื่อโจทย์ให้แสดงจุดที่ทำดีหรือความเสี่ยงเพิ่มเติม",
    "how": "Accessibility ตรวจชื่อ label, role และการใช้คีย์บอร์ด; Security ตรวจ input, สิทธิ์และการเปิดเผยข้อมูล เป็นมุมตรวจเพิ่มจากฟังก์ชันหลัก",
    "inputOutput": "ตัวอย่าง: ปุ่มที่ไม่มีชื่ออาจกดได้แต่ screen reader อ่านไม่ออก; route ที่ไม่มี auth อาจเปิดข้อมูลให้คนที่ไม่ล็อกอิน",
    "pitfall": "test ผ่านไม่ได้แปลว่าเว็บปลอดภัยหรือใช้กับ keyboard ได้ครบ",
    "source": "",
    "origin": {
      "file": "บท 9 · คุณภาพและสิทธิ์",
      "href": "../src/03-express-booking-api.js",
      "before": "page/request เป็น Playwright fixtures; demo.html มี label และชื่อปุ่ม; reset endpoint ใน server เปิดเฉพาะ test mode และตรวจ x-test-token"
    },
    "examples": [
      {
        "label": "Accessibility เบื้องต้น",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ปุ่มมีชื่อและฟอร์มใช้คีย์บอร์ดได้', async ({ page }) => {\n  await page.goto('/demo.html');\n  await expect(page.getByRole('button', { name:'จองห้อง' })).toBeVisible();\n  await page.getByLabel('ห้อง', { exact:true }).focus();\n  await page.keyboard.press('Tab');\n  await expect(page.getByLabel('วันที่')).toBeFocused();\n});",
        "expected": "ปุ่มมีชื่อที่เข้าถึงได้และกด Tab จาก select ห้องไปช่องวันที่ได้"
      },
      {
        "label": "Security ของ reset endpoint",
        "kind": "runnable",
        "code": "import { test, expect } from '@playwright/test';\ntest('ห้าม reset ถ้าไม่มี token', async ({ request }) => {\n  const response = await request.post('/api/test/reset');\n  expect(response.status()).toBe(403);\n});",
        "expected": "POST /api/test/reset โดยไม่มี token ได้ 403 จึงไม่ล้างข้อมูล"
      }
    ]
  },
  {
    "id": "09-29",
    "chapter": "9",
    "group": "Code review",
    "name": "บอกจุดดี + bug + test ที่พิสูจน์",
    "meaning": "ตอบโจทย์รีวิวด้วยหลักฐานจากโค้ดและกรณี input ที่แสดงพฤติกรรม",
    "when": "ข้อสอบให้หาบั๊กและบอกว่าทำอะไรดี",
    "how": "เมื่อรีวิวโค้ด ให้ชี้จุดดีด้วยเหตุผลที่พิสูจน์ได้ และชี้ bug ด้วย input ที่ทำให้เกิด ผลจริง ผลที่ควรเป็น และ test ที่ควรเพิ่ม",
    "inputOutput": "เช่นใช้ parameterized query เป็นจุดดี; อ่าน pendingLogin.otp เมื่อ pendingLogin ไม่มีเป็น bug เพราะทำให้ 500 แทนคำตอบควบคุมได้",
    "pitfall": "อย่าเขียนเพียง \"โค้ดดี\" หรือ \"ผิด\" โดยไม่มีเหตุผลและ test case",
    "source": "",
    "origin": {
      "file": "บท 9 · รีวิวโค้ด",
      "href": "../src/02-booking-rules.js",
      "before": "ตัวอย่างเป็นคำตอบเชิงเหตุผล ไม่ใช่โค้ดที่รัน; ดู SQL ของ Lab7 และ overlaps ใน 02-booking-rules.js ประกอบ"
    },
    "examples": [
      {
        "label": "จุดดี",
        "kind": "plan",
        "code": "ใช้ pool.query(sql, [id]) → input เป็นค่า ไม่ถูกต่อเป็น SQL\nใช้ return หลัง 400 → ไม่บันทึกต่อหรือส่ง response ซ้ำ",
        "expected": "การส่ง values แยกจาก SQL และ return หลัง error เป็นจุดดีที่ชี้จากโค้ดได้"
      },
      {
        "label": "บั๊ก",
        "kind": "plan",
        "code": "ใช้ <= ใน overlaps → 09:00–10:00 กับ 10:00–11:00 ถูกปฏิเสธ\nแก้เป็น < และเพิ่ม Unit + API test ที่ขอบเวลา",
        "expected": "การใช้ <= จะทำให้ช่วงที่แตะขอบถูกมองว่าทับ; Unit test 10:00–11:00 ยืนยัน bug ได้"
      }
    ]
  }
];

// คำสั่งเสริมที่ใช้ต่อยอดจาก Lab6–8 และโจทย์ทดสอบบท 9
window.CSS233_CATALOG.push(...[
  {
    id: '06-15', chapter: '6', group: 'JavaScript arrays',
    name: 'find() / findIndex() / some() / filter() / map() / includes()',
    meaning: 'ค้นหนึ่งรายการ ตัดสินว่ามีหรือไม่ คัดหลายรายการ และแปลงรายการโดยไม่แก้อาร์เรย์ต้นทาง',
    when: 'ต้องหาการจองตาม ID ตรวจเวลาชน กรองตามวัน หรือแสดงข้อมูลบนหน้าเว็บ',
    how: 'find คืนสมาชิกแรกหรือ undefined; findIndex คืนตำแหน่งหรือ -1; some คืน boolean; filter คืนอาร์เรย์ที่ผ่านเงื่อนไข; map คืนอาร์เรย์ที่แปลงแล้ว; includes ตรวจว่ามีค่าที่ระบุ',
    inputOutput: 'ทุกตัวรับ callback ยกเว้น includes ที่รับค่าโดยตรง อ่านผลให้ตรงชนิดก่อนนำไปใช้ เช่น findIndex ได้ -1 ต้องไม่ส่งเข้า splice',
    pitfall: 'find หาไม่เจอต้องตรวจ undefined; map ไม่ได้แก้ต้นฉบับ และ filter อาจได้อาร์เรย์ว่าง',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
    origin: { file: 'src/02-booking-rules.js และ 03-booking-store.js', href: '../src/03-booking-store.js', before: 'records เป็นอาร์เรย์รายการจองใน createBookingStore(); ตัวอย่างกำหนด records และ target เองเพื่อทดลองแยกจาก server' },
    examples: [
      { label: 'ค้น ID และถามว่ามีเวลาชนไหม', kind: 'excerpt', code: "const records = [{ id:'b1', room:'A', start:'09:00', end:'10:00' }];\nconst target = 'b1';\nconst found = records.find(item => item.id === target); // object\nconst index = records.findIndex(item => item.id === target); // 0\nconst occupied = records.some(item => item.room === 'A' && item.start < '09:30' && '09:30' < item.end); // true", expected: 'found.id เป็น b1, index เป็น 0 และ occupied เป็น true; เวลาตัวอย่างเป็น HH:MM ที่จัดรูปแบบเท่ากัน' },
      { label: 'กรอง แปลง และตรวจค่าที่อนุญาต', kind: 'excerpt', code: "const records = [{ room:'A', date:'2026-11-16' }, { room:'B', date:'2026-11-17' }];\nconst today = records.filter(item => item.date === '2026-11-16');\nconst labels = today.map(item => `ห้อง ${item.room}`);\nconst allowed = ['A', 'B', 'C'].includes('A');", expected: "today มีหนึ่งรายการ, labels เป็น ['ห้อง A'] และ allowed เป็น true" }
    ]
  },
  {
    id: '06-16', chapter: '6', group: 'JavaScript arrays',
    name: 'push() / splice() / object spread',
    meaning: 'เพิ่มหรือลบรายการในอาร์เรย์ และสร้างสำเนา object พร้อมข้อมูลใหม่',
    when: 'ทำ in-memory store หรือเพิ่ม ID ที่ server สร้างเองก่อนบันทึก',
    how: 'push เพิ่มท้ายอาร์เรย์เดิม; splice(index, 1) ลบหนึ่งตัวที่ตำแหน่ง; {...item} สร้าง shallow copy และค่าที่เขียนทีหลังทับค่าก่อนหน้า',
    inputOutput: 'push คืนความยาวใหม่, splice คืนอาร์เรย์ที่ลบ, object spread คืน object ใหม่',
    pitfall: 'ต้องเช็ก index >= 0 ก่อน splice; splice(-1, 1) จะลบตัวท้าย และ spread เป็นสำเนาชั้นเดียว',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax',
    origin: { file: 'src/03-booking-store.js', href: '../src/03-booking-store.js', before: 'records เก็บในหน่วยความจำ; ตัวอย่างนี้ใช้ ID คงที่เพื่อดูผลได้ง่าย' },
    examples: [
      { label: 'เพิ่มรายการโดยไม่เชื่อ ID จาก client', kind: 'excerpt', code: "const records = [];\nconst input = { room:'A', start:'09:00' };\nconst saved = { ...input, id:'server-1' };\nconst length = records.push(saved);", expected: 'records มี saved หนึ่งตัว, length เท่ากับ 1 และ saved.id เป็น server-1' },
      { label: 'ลบเฉพาะเมื่อพบ ID', kind: 'excerpt', code: "const records = [{ id:'a' }, { id:'b' }];\nconst index = records.findIndex(item => item.id === 'b');\nif (index >= 0) records.splice(index, 1);", expected: 'records เหลือ [{ id: a }]; หากไม่พบ index เป็น -1 และไม่ลบตัวท้าย' }
    ]
  },
  {
    id: '06-17', chapter: '6', group: 'Validation',
    name: 'typeof / Array.isArray() / trim() / RegExp.test()',
    meaning: 'ตรวจชนิดและรูปแบบ input ก่อนนำไปบันทึกหรือคำนวณ',
    when: 'รับ req.body ที่อาจเป็นค่าว่าง อาร์เรย์ ข้อความช่องว่าง หรือเวลา/OTP ผิดรูปแบบ',
    how: 'typeof แยกชนิดพื้นฐาน; Array.isArray แยกอาร์เรย์จาก object; trim ตัดช่องว่างหัวท้าย; regex.test คืน true/false ว่าตรงรูปแบบ',
    inputOutput: 'เริ่มตรวจ body ก่อนอ่าน field; validation ที่ไม่ผ่านควรตอบ 400 และไม่เปลี่ยนข้อมูล',
    pitfall: "typeof null เป็น 'object'; ต้องเช็ก null ก่อน และ regex รูปแบบอย่างเดียวไม่รับประกันว่าเป็นวันที่จริง",
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions',
    origin: { file: 'Lab7/src/server.js และ src/02-booking-rules.js', href: '../src/02-booking-rules.js', before: 'input ในตัวอย่างคือข้อมูลจำลองจาก req.body; ชุดจองห้องจริงใช้ validateBooking() ตรวจต่อ' },
    examples: [
      { label: 'ชื่อรายวิชา', kind: 'excerpt', code: "const input = { name:'  Web Programming  ' };\nconst valid = typeof input?.name === 'string' && input.name.trim().length > 0;\nconst normalized = valid ? input.name.trim() : null;", expected: "valid เป็น true และ normalized เป็น 'Web Programming'" },
      { label: 'ป้องกัน body ผิดชนิดและตรวจ OTP', kind: 'excerpt', code: "const body = { otp:'012345' };\nconst objectBody = body !== null && typeof body === 'object' && !Array.isArray(body);\nconst validOtp = objectBody && typeof body.otp === 'string' && /^[0-9]{6}$/.test(body.otp);", expected: 'objectBody และ validOtp เป็น true; [] หรือ null ไม่ผ่าน' }
    ]
  },
  {
    id: '06-18', chapter: '6', group: 'Async',
    name: 'async / await / try / catch / finally',
    meaning: 'รอ Promise จัดการข้อผิดพลาด และคืนทรัพยากรหลังทำงาน',
    when: 'เรียก fetch, query ฐานข้อมูล หรือส่งอีเมลที่อาจล้ม',
    how: 'async ทำให้ฟังก์ชันคืน Promise; await รอผลหรือโยน rejection; catch จับข้อผิดพลาด; finally ทำงานทั้งสำเร็จและล้ม เหมาะกับ release client',
    inputOutput: 'await fetch สำเร็จแม้ HTTP 400/500 จึงต้องตรวจ response.ok; network error จึงเข้า catch',
    pitfall: 'อย่าตอบ response ซ้ำใน catch หลังส่งไปแล้ว; อย่าลืม await ก่อนอ่านผล Promise',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch',
    origin: { file: 'src/booking-demo.js', href: '../src/booking-demo.js', before: 'ตัวอย่างใช้ URL ของ booking API; เมื่อแยกเป็น snippet ต้องรันในหน้าเว็บที่เปิด server ของ src' },
    examples: [
      { label: 'HTTP error กับ network error', kind: 'excerpt', code: "async function loadBookings() {\n  try {\n    const response = await fetch('/api/bookings');\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    return (await response.json()).bookings;\n  } catch (error) {\n    console.error('โหลดไม่ได้:', error.message);\n    return [];\n  }\n}", expected: '200 คืนรายการ; HTTP 500 หรือเครือข่ายล้มเข้า catch แล้วคืน []' },
      { label: 'คืน database client เสมอ', kind: 'excerpt', code: "const client = await pool.connect(); // pool มาจาก import ในไฟล์ server\ntry {\n  const result = await client.query('SELECT id FROM courses');\n  return result.rows;\n} finally {\n  client.release();\n}", expected: 'คืน connection แม้ query ล้ม; snippet นี้อยู่ใน async function ที่ import pool แล้ว' }
    ]
  },
  {
    id: '06-19', chapter: '6', group: 'HTTP data',
    name: 'JSON.stringify() / URLSearchParams / encodeURIComponent()',
    meaning: 'แปลง object เป็น JSON และเข้ารหัสข้อมูลใน query string หรือ path',
    when: 'ส่ง POST ด้วย fetch, กรองรายการตามวัน หรือใส่ ID ลงใน URL',
    how: 'JSON.stringify ใช้กับ request body; URLSearchParams จัด query key/value; encodeURIComponent ใช้กับค่า path segment หนึ่งค่า',
    inputOutput: 'ส่ง JSON ต้องกำหนด Content-Type: application/json; ฝั่ง Express ใช้ express.json() จึงอ่าน req.body ได้',
    pitfall: 'อย่าต่อค่าที่ผู้ใช้กรอกลง URL ตรง ๆ; JSON.stringify ไม่แทนการตรวจ input ฝั่ง server',
    source: 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams',
    origin: { file: 'src/booking-demo.js', href: '../src/booking-demo.js', before: 'booking เป็น object ที่อ่านจากฟอร์ม; date และ id ในตัวอย่างกำหนดค่าไว้ให้เห็น URL ที่ได้' },
    examples: [
      { label: 'ส่ง JSON', kind: 'excerpt', code: "const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\nconst response = await fetch('/api/bookings', {\n  method:'POST', headers:{ 'Content-Type':'application/json' },\n  body: JSON.stringify(booking)\n});", expected: 'server อ่าน object ได้จาก req.body; ถ้าถูกต้อง status 201' },
      { label: 'query และ path', kind: 'excerpt', code: "const date = '2026-11-16';\nconst query = new URLSearchParams({ date });\nconst listUrl = `/api/bookings?${query}`;\nconst id = 'room A/1';\nconst deleteUrl = `/api/bookings/${encodeURIComponent(id)}`;", expected: 'listUrl มี ?date=2026-11-16 และ slash ใน id ถูกเข้ารหัส ไม่กลายเป็น path ใหม่' }
    ]
  },
  {
    id: '06-20', chapter: '6', group: 'Express errors',
    name: 'next(error) / error middleware',
    meaning: 'ส่งข้อผิดพลาดไปจุดจัดการกลางเพื่อให้ API ตอบอย่างสม่ำเสมอ',
    when: 'หลาย route ต้องจัดการ query error หรือ JSON body ผิด',
    how: 'ใน middleware ที่ใช้ callback เรียก next(error); error middleware ต้องมีพารามิเตอร์สี่ตัว (error, req, res, next) และวางหลัง routes; Express 5 ส่ง rejected Promise จาก async handler ให้เอง',
    inputOutput: 'error handler แปลง error ที่รู้จักเป็น 400/413 และ error ภายในเป็น 500 โดยเก็บรายละเอียดใน server log',
    pitfall: 'เช็ก res.headersSent ก่อนส่งคำตอบใหม่; อย่าเผย stack trace ให้ client',
    source: 'https://expressjs.com/en/guide/error-handling/',
    origin: { file: 'src/03-express-booking-api.js', href: '../src/03-express-booking-api.js', before: 'ตัวอย่างเป็นส่วนที่วางใน Express app หลังสร้าง app = express(); ไฟล์ต้นทางมี error handler หลัง routes' },
    examples: [
      { label: 'ส่ง error จาก callback', kind: 'excerpt', code: "app.get('/api/example', (req, res, next) => {\n  readFile('missing.json', 'utf8', (error, data) => {\n    if (error) return next(error);\n    return res.type('json').send(data);\n  });\n});\n// ต้อง import readFile จาก node:fs และประกาศ app ก่อน", expected: 'เมื่ออ่านไฟล์ไม่ได้ จะเข้า error middleware ที่วางหลัง route' },
      { label: 'ตัวจัดการ error กลาง', kind: 'excerpt', code: "app.use((error, req, res, next) => {\n  if (res.headersSent) return next(error);\n  console.error(error);\n  return res.status(500).json({ error:'INTERNAL_ERROR' });\n});", expected: 'client ได้ JSON 500; รายละเอียด error อยู่ใน server log' }
    ]
  },
  {
    id: '07-11', chapter: '7', group: 'Database',
    name: 'pool.connect() / BEGIN / COMMIT / ROLLBACK / release()',
    meaning: 'ทำหลาย SQL ให้สำเร็จพร้อมกันหรือย้อนกลับพร้อมกัน',
    when: 'โจทย์ต้องเขียนหลายตารางที่ต้องคงข้อมูลให้ตรงกัน เช่น สร้างคำสั่งซื้อพร้อมหักสต็อก',
    how: 'ขอ client หนึ่งตัวจาก pool; BEGIN เริ่ม transaction; ใช้ client.query ตัวเดิมทุกคำสั่ง; COMMIT เมื่อครบ; ROLLBACK เมื่อมี error; release ใน finally',
    inputOutput: 'ถ้า query ใดล้ม จะไม่มีการเปลี่ยนแปลงจาก transaction นั้นหลัง ROLLBACK',
    pitfall: 'ห้ามใช้ pool.query แทรกระหว่าง transaction เพราะอาจใช้คนละ connection; ตัวอย่างนี้เป็นโจทย์เสริม ไม่ใช่ route ใน Lab7',
    source: 'https://node-postgres.com/features/transactions',
    origin: { file: 'Lab7/src/db.js', href: '../Lab7/src/db.js', before: 'ต้องมี PostgreSQL และ import { pool } from ./db.js; ตาราง accounts เป็นสถานการณ์สมมติ ต้องสร้าง schema ให้ตรงก่อนรัน' },
    examples: [
      { label: 'โอนเงินสองบัญชี', kind: 'excerpt', code: "const client = await pool.connect();\ntry {\n  await client.query('BEGIN');\n  const debit = await client.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1 RETURNING id', [100, 1]);\n  if (debit.rowCount !== 1) throw new Error('ยอดไม่พอ');\n  const credit = await client.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2 RETURNING id', [100, 2]);\n  if (credit.rowCount !== 1) throw new Error('ไม่พบบัญชีปลายทาง');\n  await client.query('COMMIT');\n} catch (error) {\n  await client.query('ROLLBACK');\n  throw error;\n} finally {\n  client.release();\n}", expected: 'สำเร็จทั้งสอง UPDATE หรือย้อนกลับทั้งคู่; snippet อยู่ใน async function ที่ import pool แล้ว' },
      { label: 'ลำดับที่ต้องจำ', kind: 'plan', code: 'connect → BEGIN → query ทุกตัวผ่าน client เดิม → COMMIT\nมี error → ROLLBACK → ส่ง error ต่อ\nทุกทางออก → release ใน finally', expected: 'ไม่มี connection ค้าง และข้อมูลไม่ค้างครึ่งทาง' }
    ]
  },
  {
    id: '08-10', chapter: '8', group: 'Authentication',
    name: 'requireLogin / req.session.destroy()',
    meaning: 'กันหน้าเฉพาะสมาชิกและลบ session เมื่อล็อกเอาต์',
    when: 'มีหน้า profile หรือ API ที่ผู้ไม่ล็อกอินห้ามเข้า',
    how: 'middleware อ่าน req.session.username แล้วเรียก next เมื่อผ่าน; ไม่ผ่านตอบ 401 หรือ redirect ตามชนิด route; destroy ลบข้อมูล session ฝั่ง server และ clear cookie ด้วย options ที่ตรงกัน',
    inputOutput: 'ก่อน login เข้า protected route ไม่ได้; หลัง logout session เดิมใช้ไม่ได้อีก',
    pitfall: 'ต้องจัดการ error จาก destroy; session cookie ไม่ใช่ข้อมูล login ทั้งหมด และการ clear cookie ต้องใช้ path/options ให้ตรง',
    source: 'https://expressjs.com/en/resources/middleware/session/',
    origin: { file: 'Lab8/server.js', href: '../Lab8/server.js', before: 'Lab8 ตั้ง express-session แล้ว; requireLogin และ logout ด้านล่างเป็นตัวอย่างต่อยอด ต้องเพิ่มลงใน server ถ้าจะใช้จริง' },
    examples: [
      { label: 'กัน route', kind: 'excerpt', code: "function requireLogin(req, res, next) {\n  if (!req.session.username) return res.status(401).send('Please log in');\n  return next();\n}\napp.get('/api/me', requireLogin, (req, res) => {\n  res.json({ username:req.session.username });\n});", expected: 'ไม่มี session ได้ 401; มี session ได้ JSON ชื่อผู้ใช้' },
      { label: 'ออกจากระบบ', kind: 'excerpt', code: "app.post('/logout', (req, res) => {\n  req.session.destroy((error) => {\n    if (error) return res.status(500).send('Logout failed');\n    res.clearCookie('connect.sid', { path:'/' });\n    return res.redirect(303, '/login');\n  });\n});", expected: 'session ถูกลบแล้ว redirect ไป /login; ต้องทดสอบว่า cookie เดิมเข้า /profile ไม่ได้' }
    ]
  },
  {
    id: '09-30', chapter: '9', group: 'Vitest setup',
    name: 'afterEach() / vi.restoreAllMocks() / vi.useFakeTimers()',
    meaning: 'แยก state ระหว่าง test และควบคุมเวลาเพื่อทดสอบวันหมดอายุ',
    when: 'mock หรือเวลาจาก test หนึ่งทำให้ test ถัดไปล้ม หรืออยากตรวจ OTP หมดอายุโดยไม่รอจริง',
    how: 'beforeEach ตั้งค่าเริ่ม; afterEach คืน spy และ timer; vi.setSystemTime ย้ายเวลาใน fake timers; restoreAllMocks คืน method ที่ spyOn แทนไว้',
    inputOutput: 'test เวลา 5 นาทีมีผลคงที่; test ถัดไปกลับใช้เวลาและ method จริง',
    pitfall: 'restoreAllMocks ไม่คืน mock จาก vi.fn ที่สร้างเอง; useRealTimers ต้องเรียกหลัง test ที่ใช้ fake timers',
    source: 'https://vitest.dev/api/vi.html',
    origin: { file: 'Lab8/server.test.js', href: '../Lab8/server.test.js', before: 'Lab8 ใช้ node:test; โค้ดนี้เป็นรูปแบบ Vitest สำหรับฝึกเวลา OTP ในไฟล์ .test.js ที่ติดตั้ง vitest แล้ว' },
    examples: [
      { label: 'ทดสอบเวลาหมดอายุแบบไม่รอ', kind: 'runnable', code: "import { test, expect, vi, afterEach } from 'vitest';\nafterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });\ntest('challenge หมดอายุเมื่อครบ 5 นาที', () => {\n  vi.useFakeTimers();\n  vi.setSystemTime(new Date('2026-11-16T09:00:00Z'));\n  const expiresAt = Date.now() + 5 * 60 * 1000;\n  vi.advanceTimersByTime(5 * 60 * 1000);\n  expect(Date.now() >= expiresAt).toBe(true);\n});", expected: 'ผ่านทันทีโดยไม่ต้องรอ 5 นาทีจริง และคืนเวลาเดิมหลัง test' },
      { label: 'คืน spy หลังแต่ละ test', kind: 'runnable', code: "import { test, expect, vi, afterEach } from 'vitest';\nafterEach(() => vi.restoreAllMocks());\ntest('spy ถูกเรียกหนึ่งครั้ง', () => {\n  const logger = { write: () => 'saved' };\n  const spy = vi.spyOn(logger, 'write');\n  logger.write();\n  expect(spy).toHaveBeenCalledTimes(1);\n});", expected: 'ผ่านและคืน method ที่ถูก spy เมื่อจบ test' }
    ]
  },
  {
    id: '09-31', chapter: '9', group: 'Assertions',
    name: 'toBeNull() / toHaveValue() / toBeFocused()',
    meaning: 'ตรวจค่า null ของ Unit และค่ากับโฟกัสของช่องกรอกใน E2E',
    when: 'store คืน null เมื่อจองชน หรือฟอร์มแสดงค่าและลำดับ Tab ไม่ถูก',
    how: 'toBeNull ใช้กับค่าจากฟังก์ชัน; toHaveValue กับ locator ของ input/select; toBeFocused กับ element ที่กำลังรับคีย์บอร์ด',
    inputOutput: 'assertion ควรบอกพฤติกรรมที่ผู้ใช้หรือ API สังเกตได้ ไม่ใช่เพียงเช็กว่าไม่มี exception',
    pitfall: 'Playwright matcher มีการรออัตโนมัติ; อย่าสลับกับ expect แบบ Unit ที่ตรวจค่าทันที',
    source: 'https://playwright.dev/docs/test-assertions',
    origin: { file: 'src/demo.html และ 03-booking-store.js', href: '../src/demo.html', before: 'E2E เปิด /demo.html; Unit สร้าง store ใหม่ในแต่ละ test เพื่อไม่พึ่งข้อมูลเดิม' },
    examples: [
      { label: 'null หมายถึงการจองชน', kind: 'runnable', code: "import { test, expect } from 'vitest';\nimport { createBookingStore } from './03-booking-store.js';\ntest('จองชนแล้วคืน null', () => {\n  const store = createBookingStore();\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  store.create(booking);\n  expect(store.create(booking)).toBeNull();\n});", expected: 'test ผ่านเมื่อ store ไม่เพิ่มรายการซ้ำและคืน null' },
      { label: 'ค่าในช่องและจุดโฟกัส', kind: 'runnable', code: "import { test, expect } from '@playwright/test';\ntest('เลือกห้องและเลื่อนไปวันที่', async ({ page }) => {\n  await page.goto('/demo.html');\n  const room = page.getByLabel('ห้อง', { exact:true });\n  await room.selectOption('A');\n  await expect(room).toHaveValue('A');\n  await room.focus();\n  await page.keyboard.press('Tab');\n  await expect(page.getByLabel('วันที่')).toBeFocused();\n});", expected: 'ช่องห้องมีค่า A และ Tab ไปช่องวันที่' }
    ]
  },
  {
    id: '09-32', chapter: '9', group: 'Test CLI',
    name: 'test.only / test.skip / --list / --repeat-each / --last-failed',
    meaning: 'เลือก test ที่จะรันและสืบ test ที่ล้มเป็นบางครั้ง',
    when: 'แก้บัคเฉพาะจุด ตรวจว่าพบ test กี่ตัว หรือหาความไม่เสถียร',
    how: 'only รันเฉพาะรายการ; skip ข้ามรายการ; --list แสดงรายการที่ค้นพบ; --repeat-each N รันซ้ำ; --last-failed รันเฉพาะ test ที่ล้มรอบก่อน',
    inputOutput: 'ดูจำนวน test ที่ถูกเลือกก่อนสรุปว่า suite ผ่าน; ใช้ --repeat-each เพื่อดู flaky test',
    pitfall: 'ลบ only/skip ที่ใช้ชั่วคราวก่อนส่งงาน; --last-failed ต้องมีผลรันก่อนหน้า',
    source: 'https://playwright.dev/docs/test-cli',
    origin: { file: 'src/07-e2e-tests.spec.js', href: '../src/07-e2e-tests.spec.js', before: 'เปิด Terminal ที่ labt2/src ซึ่งติดตั้ง @playwright/test แล้ว; ตัวอย่าง test.only/skip เป็นส่วนของไฟล์ .spec.js' },
    examples: [
      { label: 'ค้นและรันซ้ำ', kind: 'command', code: 'npx playwright test --list\nnpx playwright test --repeat-each=5\nnpx playwright test --last-failed', expected: 'เห็น test ที่ค้นพบ; รันซ้ำห้าครั้ง; รอบสุดท้ายเลือกเฉพาะที่ล้มจากรอบก่อน' },
      { label: 'โฟกัสชั่วคราว', kind: 'excerpt', code: "import { test, expect } from '@playwright/test';\ntest.only('กำลังแก้การจองชน', async ({ request }) => {\n  const response = await request.get('/api/health');\n  expect(response.status()).toBe(200);\n});\ntest.skip('ยังไม่พร้อม: จัดการ session', async () => {});", expected: 'only ทำให้รันเฉพาะ test แรก; ลบ .only และพิจารณา .skip ก่อนส่งงาน' }
    ]
  },
  {
    id: '09-33', chapter: '9', group: 'Async assertions',
    name: 'page.waitForResponse() / expect.poll()',
    meaning: 'รอคำตอบจาก network และรอ state เปลี่ยนด้วยเงื่อนไขที่ตรวจได้',
    when: 'กดปุ่มแล้ว API หรือ UI เปลี่ยนช้า และต้องแยกว่าปัญหาอยู่ที่ network หรือ DOM',
    how: 'เริ่ม waitForResponse พร้อม click ด้วย Promise.all เพื่อไม่พลาด response; expect.poll เรียกฟังก์ชันซ้ำจนได้ค่าที่คาดหรือหมดเวลา',
    inputOutput: 'ตรวจ status ของ response ที่ตรง URL/method; poll ตรวจจำนวนรายการที่ API คืนเมื่อระบบอัปเดตแบบหน่วง',
    pitfall: 'กำหนด predicate ให้เฉพาะเจาะจง; หลีกเลี่ยง waitForTimeout แบบเดาเวลา',
    source: 'https://playwright.dev/docs/test-assertions',
    origin: { file: 'src/demo.html และ booking-demo.js', href: '../src/demo.html', before: 'E2E ใช้หน้า /demo.html กับ server ใน test mode; ก่อนแต่ละตัวอย่างต้อง reset store ด้วย x-test-token' },
    examples: [
      { label: 'รอ response ของการจอง', kind: 'runnable', code: "import { test, expect } from '@playwright/test';\ntest('กดจองแล้ว API ตอบ 201', async ({ page, request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  await page.goto('/demo.html');\n  await page.getByLabel('ห้อง', { exact:true }).selectOption('A');\n  await page.getByLabel('วันที่').fill('2026-11-16');\n  const [response] = await Promise.all([\n    page.waitForResponse(r => r.url().endsWith('/api/bookings') && r.request().method() === 'POST'),\n    page.getByRole('button', { name:'จองห้อง' }).click()\n  ]);\n  expect(response.status()).toBe(201);\n});", expected: 'จับ POST /api/bookings ที่เกิดจากคลิกและตรวจ status 201' },
      { label: 'รอ state จาก API', kind: 'runnable', code: "import { test, expect } from '@playwright/test';\ntest('รอจนรายการเพิ่ม', async ({ request }) => {\n  await request.post('/api/test/reset', { headers:{ 'x-test-token':'classroom-test-only' } });\n  const booking = { room:'A', date:'2026-11-16', start:'09:00', end:'10:00' };\n  expect((await request.post('/api/bookings', { data:booking })).status()).toBe(201);\n  await expect.poll(async () => {\n    const response = await request.get('/api/bookings');\n    return (await response.json()).bookings.length;\n  }).toBe(1);\n});", expected: 'poll หยุดเมื่อ API คืนหนึ่งรายการ; ตัวอย่างนี้ควรผ่านทันทีเพราะ API บันทึกแบบ synchronous' }
    ]
  }
]);
