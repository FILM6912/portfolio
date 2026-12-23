# Watcharaphon Pamayayang · AI / ML Portfolio

[เปิดหน้าเว็บ](https://film6912.github.io/portfolio/) · [ตัวอย่างหน้ารายละเอียด](https://film6912.github.io/portfolio/?project=corporate-brain)

เว็บไซต์แบบ static รองรับไทย อังกฤษ และจีนตัวย่อ ไม่ต้อง build หรือใช้ backend

## โครงสร้าง

```text
index.html              หน้าแรกและโครงร่วมทุกหน้า
data/
  profile.js            ประวัติ การศึกษา และข้อความในหน้าแรก
  projects.js           ข้อมูลผลงานทั้งสามภาษาและขั้นตอนการทำงาน
assets/
  css/base.css          ธีม ฟอนต์ และ layout หลัก
  css/projects.css      การ์ดและหน้ารายละเอียด
  js/app.js             การตั้งค่าภาษา ธีม และทักษะ
  js/projects.js        สร้างรายการหรือหน้ารายละเอียดตาม query parameter
  fonts/                Manrope, Noto Sans Thai และใบอนุญาต
  images/               ภาพบุคคลและภาพประกอบโปรเจกต์
tests/smoke.py          ทดสอบด้วย Playwright และ Chrome
```

## เพิ่มผลงาน

1. วางภาพปกใน `assets/images/` ใช้ภาพแนวนอนประมาณ 1.65:1 ที่ไม่มีข้อมูลภายใน
2. คัดลอกหนึ่งรายการใน `data/projects.js` ตั้ง `id` ภาษาอังกฤษไม่ซ้ำ เช่น `vision-inspector` แล้วเปลี่ยน `company`, `image` และ `tags`
3. กรอก `title`, `summary`, `problem` และ `steps` ตามลำดับภาษา `[ไทย, อังกฤษ, จีน]` โดย `steps` มี 3 ส่วนคือข้อมูลนำเข้า การประมวลผล และผลลัพธ์ ใช้เฉพาะข้อมูลที่ตรวจสอบแล้วจากผู้ดูแลเว็บ เนื่องจากใช้ HTML template
4. เปิด `index.html?project=vision-inspector` และตรวจการ์ดบนหน้าแรก ไม่ต้องสร้างหน้า HTML เพิ่ม อย่าเปลี่ยน id เดิมถ้าลิงก์ถูกแชร์แล้ว

## ทดสอบและเผยแพร่

เปิด `index.html` ใน Chrome ได้โดยตรง หรือใช้ `python -m http.server 8000 --bind 127.0.0.1` แล้วเปิด http://127.0.0.1:8000/

```sh
python -m pip install playwright
python tests/smoke.py
python tests/smoke.py https://film6912.github.io/portfolio/
```

GitHub Pages เผยแพร่จาก root ของ `main` เมื่อ push ตรวจผลที่แท็บ Actions ก่อนทดสอบ URL จริง
