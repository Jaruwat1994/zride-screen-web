import type { Metadata } from "next";
import { Header, Footer } from "@/components/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ZRide Screen — ทุกเส้นทาง หน้าจอในแบบคุณ", template: "%s | ZRide Screen" },
  description: "เปลี่ยนจอรถ Zontes ให้เป็นเพื่อนร่วมทางด้วย Android Auto แบบไร้สาย หน้าปัดที่ปรับได้ และคู่มือติดตั้งภาษาไทยทีละขั้น พร้อมภาพจากแอปจริง",
  applicationName: "ZRide Screen",
  openGraph: {
    title: "ZRide Screen — Ride connected.",
    description: "Android Auto ไร้สาย หน้าปัดในแบบคุณ คู่มือเริ่มต้นภาษาไทย",
    locale: "th_TH",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>
        <a className="skip-link" href="#main">ข้ามไปเนื้อหา</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
