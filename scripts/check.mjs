// ตรวจเนื้อหาและไฟล์ภาพก่อน deploy
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fail = (msg) => { console.error(`FAIL: ${msg}`); process.exit(1); };

// 1) ภาพที่อ้างในซอร์สต้องมีอยู่จริง
const srcFiles = ["src/app/page.tsx", "src/app/guide/page.tsx", "src/lib/guide.ts"];
const refs = new Set();
for (const f of srcFiles) {
  const text = readFileSync(join(root, f), "utf8");
  for (const m of text.matchAll(/["'](\/images\/[^"']+\.webp|\/screenshots\/[^"']+\.webp)["']/g)) refs.add(m[1]);
}
for (const ref of refs) {
  if (!existsSync(join(root, "public", ref))) fail(`missing asset: ${ref}`);
}
console.log(`ok: ${refs.size} asset refs resolve`);

// 2) คู่มือต้องมีครบ 5 ขั้นและภาพไม่ซ้ำกัน
const guide = readFileSync(join(root, "src/lib/guide.ts"), "utf8");
const numbers = guide.match(/number: "(\d+)"/g) ?? [];
const shots = new Set(guide.match(/screenshot: "([^"]+)"/g) ?? []);
if (numbers.length !== 5) fail(`guide steps = ${numbers.length}, want 5`);
if (shots.size !== 5) fail(`unique screenshots = ${shots.size}, want 5`);
console.log("ok: 5 guide steps with unique screenshots");

// 3) เนื้อหาภาษาไทยมีอยู่ในทั้งสองหน้า
const pages = ["src/app/page.tsx", "src/app/guide/page.tsx"];
const mustHave = ["คู่มือ", "ZRide"];
for (const p of pages) {
  const t = readFileSync(join(root, p), "utf8");
  for (const w of mustHave) if (!t.includes(w)) fail(`${p} missing "${w}"`);
}
console.log("ok: Thai content present in both pages");
