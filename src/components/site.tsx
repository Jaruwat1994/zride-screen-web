import Link from "next/link";

export const DISCORD = "https://discord.gg/sJEyEuA7U";
export const REPOSITORY = "https://github.com/Jaruwat1994/screen-app-zontes";
export const RELEASES = `${REPOSITORY}/releases`;

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="ZRide Screen หน้าหลัก">
      <span className="brand-mark" aria-hidden="true"><i />Z</span>
      <span className="brand-name">ZRIDE<span>SCREEN</span><small>RIDE CONNECTED.</small></span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Brand />
        <nav className="nav" aria-label="เมนูหลัก">
          <Link href="/#features">ฟีเจอร์</Link>
          <Link href="/#showcase">หน้าจอ</Link>
          <Link href="/guide">คู่มือการใช้งาน</Link>
          <a href={DISCORD} target="_blank" rel="noreferrer">คอมมูนิตี้ <span aria-hidden="true">↗</span></a>
        </nav>
        <Link href="/guide" className="header-cta">เริ่มใช้งาน <Arrow /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div><Brand /><p>ทุกเส้นทาง มีหน้าจอที่ไปด้วยกัน</p><p className="footer-small">ZRide Screen เป็นโครงการอิสระ<br />ไม่ใช่แอปทางการของ Zontes</p></div>
          <div className="footer-links"><div><b>สำรวจ</b><Link href="/#features">ฟีเจอร์</Link><Link href="/#showcase">หน้าจอ</Link><Link href="/guide">คู่มือเริ่มต้น</Link></div><div><b>ช่วยเหลือ</b><Link href="/guide#faq">คำถามที่พบบ่อย</Link><a href={DISCORD} target="_blank" rel="noreferrer">Discord ↗</a><a href="https://t.me/AZURE11S" target="_blank" rel="noreferrer">ติดต่อผู้พัฒนา ↗</a></div><div><b>โครงการ</b><a href={REPOSITORY} target="_blank" rel="noreferrer">GitHub ↗</a><a href={`${REPOSITORY}/blob/main/PRIVACY.md`} target="_blank" rel="noreferrer">นโยบายความเป็นส่วนตัว ↗</a></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 ZRide Screen. Built for the ride.</span><span>DESIGNED FOR THE ROAD <span className="gold">✳</span></span></div>
      </div>
    </footer>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span aria-hidden="true">✳</span> {children}</div>;
}
