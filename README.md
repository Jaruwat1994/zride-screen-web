# ZRide Screen — เว็บไซต์แนะนำแอปและคู่มือติดตั้ง

หน้า landing page + คู่มือติดตั้งภาษาไทยของแอป **ZRide Screen** (Android) สร้างด้วย Next.js 16 (App Router) + TypeScript

- `/` — หน้าแนะนำแอป: ฟีเจอร์, ตัวอย่างหน้าปัด, ทางเขาคู่มือ, ความเข้ากันได้ของรถ
- `/guide` — คู่มือ 5 ขั้นพร้อมภาพหน้าจอจากแอปจริง + FAQ + การแก้ปัญหา

## รันในเครื่อง

```bash
npm install
npm run dev      # http://localhost:3000
```

ตรวจคุณภาพก่อน deploy:

```bash
npm run build && npm run lint && npm run typecheck
```

## ภาพหน้าจอ

ไฟล์ `guide-*.webp` ใน `public/screenshots/` จับจากเครื่องจริง (Samsung SM-A065F, Android 16, ZRide Screen `1-dev` versionCode 78) ผ่าน `adb exec-out screencap`. ภาพหน้าจอตั้งค่า/หน้าหลักที่มีข้อมูล Wi-Fi หรือจุดจอดไม่นำมาเผยแพร่

`public/images/dash-*.webp` เป็นภาพตัวอย่างหน้าตัดจากชุดตัวอย่างในแอป (ข้อมูลสาธิต) ไม่ใช่ภาพถ่ายจากรถ

## ข้อควรระวังด้านเนื้อหา

- เว็บนี้เป็นโครงการอิสระ ไม่ใช่เว็บทางการของ Zontes
- รายชื่อรุ่นรถอ้างอิงเอกสารโครงการ ไม่ใช่การรับรองจากผู้ผลิต
- ไม่มีปุ่มดาวน์โหลด APK เพราะยังไม่มีไฟล์ใน GitHub Releases — ใช้ช่องทาง Discord/Telegram แทน

## Deploy

Static-friendly (ทั้งสองหน้า prerender) ใช้ได้กับ Vercel, Netlify หรือ `next start` บนเซิร์ฟเวอร์ตัวเอง
