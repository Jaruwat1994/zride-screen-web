import Image from "next/image";
import Link from "next/link";
import { Arrow, DISCORD, RELEASES, SectionLabel } from "@/components/site";

const features = [
  { icon: "⌁", tag: "WIRELESS ANDROID AUTO", title: "เชื่อมต่อครั้งเดียว\nพร้อมทุกเส้นทาง", text: "Google Maps, Waze และเพลงโปรดบนหน้าปัด ผ่าน Wi-Fi ของรถ ไม่ต้องต่อสาย ไม่ต้องเปลี่ยนจอ", wide: true },
  { icon: "◴", tag: "YOUR DASH. YOUR STYLE.", title: "หน้าปัดที่เป็นคุณ", text: "เลือกรูปแบบ สี และข้อมูลที่อยากเห็น ทั้งความเร็ว GPS ทริป มุมเอียง และแผนที่" },
  { icon: "⌖", tag: "NAVIGATE WITH CONFIDENCE", title: "ไปได้ไกลกว่าเดิม", text: "เตรียมแผนที่ออฟไลน์ นำเข้า GPX และบันทึกเส้นทางไว้ดูหลังจบทริป" },
  { icon: "▣", tag: "MORE THAN A SCREEN", title: "คู่หูสำหรับรถคุณ", text: "บันทึกการดูแลรถ ดูจุดจอด และดึงคลิปกล้องรถผ่าน Wi-Fi ในรุ่นที่รองรับ" },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow-pill"><span className="live-dot" /> MADE FOR ZONTES. BUILT FOR YOU.</div>
            <h1>ทุกเส้นทาง<br />หน้าจอ<span className="gold">ในแบบคุณ<span className="title-dot">.</span></span></h1>
            <p className="hero-description">เปลี่ยนจอรถให้เป็นเพื่อนร่วมทาง<br />Android Auto ไร้สาย หน้าปัดที่ปรับได้<br />ทุกอย่างที่ต้องการ ก่อนออกไปขี่</p>
            <div className="hero-actions"><Link className="button button-gold" href="/guide">เริ่มต้นใช้งาน <Arrow /></Link><a className="button button-ghost" href="#showcase"><span className="play-icon" aria-hidden="true">▷</span> ดูหน้าจอจริง</a></div>
            <div className="hero-trust"><span><span className="gold">✓</span> ใช้งานฟรี</span><span><span className="gold">✓</span> ไม่มีโฆษณา</span><span>Android 10+</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-coordinates" aria-hidden="true">18°47′ N &nbsp; 98°59′ E <span>READY TO RIDE</span></div>
            <div className="hero-orbit" aria-hidden="true" />
            <div className="photo-frame"><Image src="/images/zontes-368g.webp" alt="ภาพ Zontes 368G จากหน้าจอหลักของ ZRide Screen" width={1080} height={658} priority sizes="(max-width: 760px) 100vw, 52vw" /><div className="photo-overlay" /><div className="photo-caption"><span>THE NEXT RIDE<br /><b>STARTS HERE.</b></span><span className="crosshair" aria-hidden="true">＋</span></div></div>
            <div className="floating-tag"><span className="signal-icon" aria-hidden="true">⌁</span><div>ไร้สาย. ไร้รอยต่อ.<small>YOUR PHONE. YOUR BIKE. CONNECTED.</small></div><span className="live-dot" /></div>
            <div className="dash-preview"><div className="dash-preview-top"><span><span className="gold">●</span> ZRIDE / DASH PREVIEW</span><span>01 — APEX</span></div><Image src="/images/dash-apex.webp" alt="ภาพตัวอย่างหน้าปัด APEX ข้อมูลที่ปรากฏเป็นข้อมูลสาธิต" width={1024} height={425} priority sizes="(max-width: 760px) 85vw, 38vw" /><span className="preview-note">ภาพตัวอย่างหน้าปัด · ข้อมูลสาธิต</span></div>
            <div className="visual-index" aria-hidden="true"><span>01</span><i /><span>RIDE WITHOUT LIMITS</span></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>BUILT AROUND YOUR RIDE</span><a href="#features">เลื่อนเพื่อสำรวจ <span aria-hidden="true">↓</span></a><span>ANDROID / WI-FI / ZONTES</span></div>
      </section>

      <div className="spec-strip"><div className="container spec-inner"><div><span className="spec-icon" aria-hidden="true">⌁</span><span>WIRELESS<strong>ไม่ต้องต่อสาย</strong></span></div><div><span className="spec-icon" aria-hidden="true">◈</span><span>CUSTOM DASH<strong>หน้าปัดในแบบคุณ</strong></span></div><div><span className="spec-icon" aria-hidden="true">⌖</span><span>OFFLINE MAPS<strong>เตรียมพร้อมก่อนเดินทาง</strong></span></div><div><span className="spec-icon" aria-hidden="true">↗</span><span>OPEN SOURCE<strong>พัฒนาไปด้วยกัน</strong></span></div></div></div>

      <section className="section container" id="features">
        <div className="section-heading"><div><SectionLabel>THE WAY YOU RIDE</SectionLabel><h2>จอเดิมของคุณ<br />ทำอะไรได้<span className="gold">มากกว่าเดิม</span></h2></div><p>เชื่อมต่อสิ่งที่ใช้ทุกวันเข้ากับการขี่<br />โดยไม่ต้องซื้อจอหรือกล่องใหม่<br />สำหรับรถและหน้าปัดที่รองรับ</p></div>
        <div className="features-grid">{features.map((f, i) => <article key={f.tag} className={`feature-card ${f.wide ? "feature-large" : ""}`}><div className="feature-top"><span className="feature-icon" aria-hidden="true">{f.icon}</span><span className="feature-number">0{i + 1}</span></div><div className="micro-label">{f.tag}</div><h3>{f.title.split("\n").map((part, j) => <span key={part}>{j > 0 && <br />}{part}</span>)}</h3><p>{f.text}</p><Link href={`/guide#${i === 0 ? "installation" : "modes"}`} className="feature-link">ดูวิธีใช้งาน <Arrow /></Link>{f.wide && <div className="map-decoration" aria-hidden="true"><span /><i /><b>YOUR NEXT<br />DESTINATION.</b></div>}</article>)}</div>
      </section>

      <section className="showcase-section" id="showcase"><div className="container">
        <div className="section-heading"><div><SectionLabel>MAKE IT YOURS</SectionLabel><h2>ไม่ใช่แค่จอรถ<br />นี่คือ<span className="gold">หน้าจอของคุณ</span></h2></div><div><p>ต่างสไตล์ ต่างเส้นทาง<br />เลือกหน้าปัดให้เข้ากับการขี่ของคุณ</p><Link className="text-link" href="/guide#modes">สำรวจโหมดใช้งาน <Arrow /></Link></div></div>
        <div className="showcase-grid">{[{ name: "APEX", tag: "SPORT / PRECISION", image: "apex" }, { name: "VISTA", tag: "TOURING / EXPLORATION", image: "vista" }, { name: "NEBULA", tag: "NIGHT / EXPRESSION", image: "nebula" }].map((dash, i) => <article className="showcase-card" key={dash.name}><div className="showcase-card-top"><span>0{i + 1} / DASH COLLECTION</span><span aria-hidden="true">↗</span></div><div className="showcase-image"><Image src={`/images/dash-${dash.image}.webp`} alt={`ภาพตัวอย่างหน้าปัด ${dash.name} พร้อมข้อมูลสาธิต`} width={1024} height={425} sizes="(max-width: 760px) 90vw, 33vw" /></div><div className="showcase-title"><h3>{dash.name}</h3><span>{dash.tag}</span></div></article>)}</div>
        <p className="image-disclaimer">ภาพจากชุดตัวอย่างหน้าปัดในโครงการ ใช้ข้อมูลสาธิต รูปแบบที่มีให้เลือกขึ้นอยู่กับเวอร์ชันแอป</p>
      </div></section>

      <section className="section container start-section" id="start"><div className="start-copy"><SectionLabel>YOUR FIRST CONNECTION</SectionLabel><h2>จากติดตั้ง<br />ถึง<span className="gold">พร้อมออกเดินทาง</span></h2><p>ไม่ต้องเก่งเทคโนโลยี ก็เริ่มได้<br />คู่มือภาษาไทย พร้อมภาพจากแอปจริงทุกขั้น</p><div className="mini-steps"><div><span>01</span><div><b>เตรียมแอปและอนุญาตสิทธิ์</b><p>Android 10 ขึ้นไป และ Android Auto</p></div></div><div><span>02</span><div><b>ตั้งค่า Android Auto</b><p>เปิดโหมดนักพัฒนา และ head unit server</p></div></div><div><span>03</span><div><b>สแกน QR แล้วเชื่อมต่อ</b><p>ยืนยัน Wi-Fi รอภาพปรากฏบนจอรถ</p></div></div></div><Link href="/guide" className="button button-gold">เปิดคู่มือฉบับเต็ม <Arrow /></Link><p className="source-caption">ภาพจับจาก Samsung SM-A065F · Android 16</p></div><div className="start-visual"><div className="start-visual-label"><span className="live-dot" /> CAPTURED FROM THE APP</div><div className="phone phone-back"><Image src="/screenshots/guide-aa.webp" alt="ภาพจับหน้าจอจริง ขั้นตอนตั้งค่า Android Auto" width={720} height={1600} sizes="(max-width: 760px) 45vw, 230px" /></div><div className="phone phone-front"><Image src="/screenshots/guide-connect.webp" alt="ภาพจับหน้าจอจริง ขั้นตอนสแกน QR และเชื่อมต่อ" width={720} height={1600} sizes="(max-width: 760px) 50vw, 260px" /></div><div className="start-visual-footer"><span>5 STEPS. ONE GREAT RIDE.</span><span aria-hidden="true">↗</span></div></div></section>

      <section className="compat-section"><div className="container compat-inner"><div><SectionLabel>CHECK YOUR RIDE</SectionLabel><h2>รถของคุณ<span className="gold">พร้อมไหม?</span></h2><p>สำหรับจอ Carbit / EasyConn ที่มี QR จับคู่<br />ตรวจสอบรุ่นและเฟิร์มแวร์ก่อนเริ่มใช้งาน</p><Link href="/guide#compatibility" className="text-link">ตรวจสอบความเข้ากันได้ <Arrow /></Link></div><div className="bike-list"><div><span>ZONTES 368</span><b>G / K / E / D</b><span className="support-pill">ระบุว่ารองรับ</span></div><div><span>ZONTES 125</span><b>X / V</b><span className="support-pill">ระบุว่ารองรับ</span></div><div><span>รุ่นอื่น ๆ</span><b>Carbit / EasyConn</b><span className="support-pill pending">ตรวจสอบก่อน</span></div><p>อ้างอิงเอกสารโครงการ ไม่รับประกันรถทุกปีหรือทุกเฟิร์มแวร์</p></div></div></section>

      <section className="container community-section"><div className="community-card"><div><SectionLabel>BETTER TOGETHER</SectionLabel><h2>เส้นทางต่อไป<br />ไปด้วยกัน<span className="gold">ดีกว่า</span></h2><p>ถามวิธีตั้งค่า แชร์ประสบการณ์ และช่วยกันพัฒนา<br />พบกับชุมชน ZRide Screen บน Discord</p></div><div className="community-action"><a href={DISCORD} target="_blank" rel="noreferrer" className="button button-gold">เข้าร่วมคอมมูนิตี้ <Arrow diagonal /></a><a href={RELEASES} target="_blank" rel="noreferrer" className="text-link">ตรวจสอบการเผยแพร่บน GitHub <Arrow diagonal /></a><p>ยังไม่มี APK ในหน้า Releases ณ วันที่จัดทำเว็บ<br />สอบถามไฟล์ติดตั้งจากผู้พัฒนาผ่านชุมชน</p></div><div className="community-watermark" aria-hidden="true">Z</div></div></section>
    </main>
  );
}
