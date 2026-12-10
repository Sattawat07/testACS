// บท 6 และ 9: JavaScript ฝั่ง browser ของหน้า demo.html
const form = document.querySelector('#booking-form'); // เลือก form ที่ผู้ใช้กรอก
const status = document.querySelector('#status'); // เลือกพื้นที่แสดงผลสำเร็จหรือ error
const list = document.querySelector('#booking-list'); // เลือกพื้นที่แสดงรายการจอง
const count = document.querySelector('#booking-count'); // เลือกตัวนับจำนวนรายการ
const dateInput = document.querySelector('#date'); // เลือกช่องวันที่
dateInput.value = new Date().toLocaleDateString('en-CA'); // ตั้งค่าเริ่มต้นเป็นวันปัจจุบันตามเครื่องผู้ใช้
function showStatus(message, isError = false) { // แสดงข้อความหลังคำขอ
  status.textContent = message; // ใช้ textContent เพื่อไม่ตีความข้อมูลเป็น HTML
  status.dataset.kind = isError ? 'error' : 'success'; // ให้ CSS เลือกสีตามผลลัพธ์
} // จบฟังก์ชัน showStatus
async function loadBookings() { // โหลดรายการสำหรับวันที่เลือก
  const query = new URLSearchParams({ date: dateInput.value }); // เข้ารหัส query string อย่างถูกต้อง
  const response = await fetch(`/api/bookings?${query}`); // ส่ง GET ไปยัง API
  if (!response.ok) throw new Error('โหลดรายการจองไม่สำเร็จ'); // HTTP error ต้องตรวจเอง
  const data = await response.json(); // แปลง JSON หลังยืนยันว่าตอบสำเร็จ
  list.replaceChildren(); // ล้างรายการเดิมก่อนแสดงผลใหม่
  count.textContent = `${data.bookings.length} รายการ`; // อัปเดตจำนวนรายการบนหน้า
  for (const booking of data.bookings) { // วนสร้างแถวสำหรับแต่ละรายการ
    const row = document.createElement('li'); // สร้างรายการ HTML ที่ปลอดภัยต่อข้อมูล
    const label = document.createElement('span'); // สร้างข้อความอธิบายรายการ
    label.textContent = `ห้อง ${booking.room}: ${booking.start}–${booking.end}`; // แสดงด้วย textContent
    const button = document.createElement('button'); // สร้างปุ่มยกเลิก
    button.type = 'button'; // กันปุ่มนี้ไม่ให้ submit form
    button.textContent = 'ยกเลิก'; // ชื่อปุ่มที่ผู้ใช้และ test อ่านได้
    button.setAttribute('aria-label', `ยกเลิกห้อง ${booking.room} ${booking.start} ถึง ${booking.end}`); // เพิ่มชื่อที่ชัดสำหรับ screen reader
    button.addEventListener('click', async () => { // เริ่มทำงานเมื่อกดปุ่มยกเลิก
      try { // จับทั้ง HTTP error และ network error
        const response = await fetch(`/api/bookings/${encodeURIComponent(booking.id)}`, { method: 'DELETE' }); // ส่ง DELETE ด้วย ID ที่เข้ารหัสแล้ว
        if (!response.ok) return showStatus('ยกเลิกไม่สำเร็จ', true); // แสดง error เมื่อ HTTP ไม่สำเร็จ
        showStatus('ยกเลิกสำเร็จ'); // แจ้งผลสำเร็จโดยไม่ parse body ของ 204
        await loadBookings(); // โหลดรายการใหม่หลังลบ
      } catch (error) { // server หรือ network ใช้งานไม่ได้
        showStatus(`ยกเลิกไม่สำเร็จ: ${error.message}`, true); // แสดง error ให้ผู้ใช้เห็น
      } // จบ try/catch
    }); // จบ click handler
    row.append(label, button); // ใส่ข้อความและปุ่มในแถว
    list.append(row); // แสดงแถวในรายการ
  } // จบ loop รายการจอง
} // จบฟังก์ชัน loadBookings
form.addEventListener('submit', async (event) => { // ดักการส่ง form เพื่อเรียก API
  event.preventDefault(); // ไม่ให้ browser เปลี่ยนหน้าโดยอัตโนมัติ
  const booking = { room: form.elements.namedItem('room').value, date: form.elements.namedItem('date').value, start: form.elements.namedItem('start').value, end: form.elements.namedItem('end').value }; // อ่าน field ตาม name อย่างชัดเจน
  try { // จัดการทั้ง network error และผล HTTP
    const response = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(booking) }); // ส่ง JSON ไป API
    const data = await response.json(); // POST route นี้คืน JSON ทั้งสำเร็จและผิดพลาด
    if (!response.ok) return showStatus(data.error === 'BOOKING_CONFLICT' ? 'เวลานี้มีคนจองแล้ว' : `ข้อมูลไม่ถูกต้อง: ${data.field ?? 'unknown'}`, true); // แสดงสาเหตุที่อ่านได้
    showStatus(`จองสำเร็จ: ห้อง ${data.booking.room}`); // แสดงผลเมื่อได้ 201
    await loadBookings(); // แสดงรายการที่เพิ่มแล้ว
  } catch (error) { // เครือข่ายหรือ server ใช้งานไม่ได้
    showStatus(`ติดต่อ server ไม่สำเร็จ: ${error.message}`, true); // แจ้งปัญหาให้ผู้ใช้เห็น
  } // จบ try/catch
}); // จบ submit handler
dateInput.addEventListener('change', () => loadBookings().catch((error) => showStatus(error.message, true))); // เปลี่ยนวันแล้วโหลดรายการใหม่
loadBookings().catch((error) => showStatus(error.message, true)); // โหลดรายการครั้งแรกเมื่อเปิดหน้า
