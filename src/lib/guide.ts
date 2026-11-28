export type GuideStep = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  note?: string;
  screenshot: string;
  alt: string;
};

export const guideSteps: GuideStep[] = [
  {
    number: "01",
    eyebrow: "ก่อนเริ่ม · 30 วินาที",
    title: "ตรวจสอบรถและโทรศัพท์",
    description: "ใช้มือถือ Android 10 ขึ้นไป พร้อม Android Auto และรถที่มีหน้าจอ MotoPlay, EasyConnect หรือ Carbit พร้อม QR สำหรับจับคู่",
    detail: "จอดรถให้เรียบร้อยก่อนตั้งค่า เปิด Wi-Fi และบลูทูธบนโทรศัพท์ และเชื่อมต่ออินเทอร์เน็ตมือถือไว้สำหรับแผนที่",
    note: "QR เพียงอย่างเดียวไม่รับประกันว่ารถทุกรุ่นรองรับ โปรดตรวจสอบรุ่นของคุณก่อน",
    screenshot: "/screenshots/guide-start.webp",
    alt: "หน้าต้อนรับในคู่มือ ZRide Screen บนแอปจริง",
  },
  {
    number: "02",
    eyebrow: "สิทธิ์การใช้งาน · 30 วินาที",
    title: "อนุญาตสิทธิ์ที่จำเป็น",
    description: "อนุญาตกล้องเพื่อสแกน QR ตำแหน่งและอุปกรณ์ใกล้เคียงเพื่อเชื่อมต่อ Wi-Fi รถ และการแจ้งเตือนเพื่อให้แอปทำงานต่อ",
    detail: "กดอนุญาตเฉพาะสิทธิ์ที่จำเป็นภายใน ZRide Screen หากยังไม่ได้ให้สิทธิ์ เปิดการตั้งค่าโทรศัพท์ → แอป → ZRide Screen → สิทธิ์",
    note: "ข้อมูลรถและทริปเก็บไว้ในโทรศัพท์เป็นหลัก อ่านรายละเอียดเพิ่มเติมในนโยบายความเป็นส่วนตัวของแอป",
    screenshot: "/screenshots/guide-permissions.webp",
    alt: "ขั้นตอนอนุญาตสิทธิ์กล้อง ตำแหน่ง อุปกรณ์ใกล้เคียง และการแจ้งเตือน",
  },
  {
    number: "03",
    eyebrow: "Android Auto · 1 นาที",
    title: "เปิดเซิร์ฟเวอร์ Android Auto",
    description: "เปิดแอป Android Auto เลื่อนลงไปแตะ Version ประมาณ 10 ครั้ง เพื่อเปิด Developer settings แล้วกด ⋮ → Start head unit server",
    detail: "ใน Android Auto 17.4 ขึ้นไป อาจต้องเริ่มเซิร์ฟเวอร์ใหม่หลังรีสตาร์ทโทรศัพท์หรืออัปเดต Android Auto ไม่จำเป็นต้องถอนการติดตั้งอัปเดต",
    note: "เมนูและชื่อการตั้งค่าอาจต่างกันไปตามรุ่น Android และเวอร์ชัน Android Auto",
    screenshot: "/screenshots/guide-aa.webp",
    alt: "คู่มือ Android Auto ใน ZRide Screen พร้อมขั้นตอน Start head unit server",
  },
  {
    number: "04",
    eyebrow: "ที่ตัวรถ · 30 วินาที",
    title: "เปิดหน้าจอจับคู่บนรถ",
    description: "บิดกุญแจรถ เปิดหน้าจอเชื่อมต่อโทรศัพท์ MotoPlay หรือ EasyConnect แล้วเปิดหน้าที่แสดง QR ค้างไว้",
    detail: "QR สำหรับแอปจะมีข้อมูล Wi-Fi สำหรับเชื่อมต่อ อย่าสแกน QR ดาวน์โหลดแอปหรือ QR ข้อมูลประจำรถ",
    note: "ก่อนเชื่อมต่อ ให้ปิดแอปคู่หูของผู้ผลิตรถชั่วคราว หากแอปนั้นกำลังใช้ Wi-Fi ของรถอยู่",
    screenshot: "/screenshots/guide-bike.webp",
    alt: "คำแนะนำใน ZRide Screen ให้เปิด QR จับคู่ที่หน้าปัดรถ",
  },
  {
    number: "05",
    eyebrow: "เชื่อมต่อ · 30 วินาที",
    title: "สแกน QR แล้วออกเดินทาง",
    description: "กลับมาที่ ZRide Screen แตะสแกน QR แล้วหันกล้องไปที่ QR บนหน้าปัด ยืนยันการเชื่อมต่อ Wi-Fi เมื่อ Android ถาม",
    detail: "รอจนการเชื่อมต่อเสร็จ จากนั้นเลือก Android Auto หน้าปัดของฉัน หรือแผนที่ แอปจะบันทึกรถไว้ ครั้งต่อไปแตะ CONNECT ได้เลย",
    note: "เมนูและความเข้ากันได้ขึ้นอยู่กับรุ่นรถ โทรศัพท์ และเวอร์ชันแอป ใช้งานโทรศัพท์ระหว่างจอดรถเท่านั้น",
    screenshot: "/screenshots/guide-connect.webp",
    alt: "ขั้นตอนสุดท้ายให้สแกน QR และเชื่อมต่อ ZRide Screen กับรถ",
  },
];
