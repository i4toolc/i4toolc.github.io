// Generate the 1200×630 Open Graph share image for 爱思助手.
// Usage:  node scripts/generate-og.mjs
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

// Register a CJK font (Windows). Falls back gracefully if missing.
const fontCandidates = [
  "C:/Windows/Fonts/msyhbd.ttc",   // Microsoft YaHei Bold
  "C:/Windows/Fonts/msyh.ttc",     // Microsoft YaHei
  "C:/Windows/Fonts/simhei.ttf",   // SimHei
  "/System/Library/Fonts/PingFang.ttc",
  "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
];
let FAMILY = "sans-serif";
for (const f of fontCandidates) {
  if (existsSync(f)) { try { GlobalFonts.registerFromPath(f, "CN"); FAMILY = "CN"; break; } catch {} }
}

const W = 1200, H = 630;
const canvas = createCanvas(W, H);
const ctx = canvas.getContext("2d");

// background gradient (brand)
const g = ctx.createLinearGradient(0, 0, W, H);
g.addColorStop(0, "#A048ED");
g.addColorStop(0.72, "#007AFF");
g.addColorStop(1, "#0067e6");
ctx.fillStyle = g;
ctx.fillRect(0, 0, W, H);

// decorative translucent circles
ctx.fillStyle = "rgba(255,255,255,0.08)";
ctx.beginPath(); ctx.arc(1030, 120, 240, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.arc(140, 560, 200, 0, Math.PI * 2); ctx.fill();

// logo (rounded)
try {
  const logo = await loadImage(join(root, "assets/img/logo-i4.png"));
  const s = 150, x = 90, y = 90, r = 34;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + s, y, x + s, y + s, r);
  ctx.arcTo(x + s, y + s, x, y + s, r);
  ctx.arcTo(x, y + s, x, y, r);
  ctx.arcTo(x, y, x + s, y, r);
  ctx.closePath();
  ctx.shadowColor = "rgba(0,0,0,0.25)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  ctx.clip();
  ctx.drawImage(logo, x, y, s, s);
  ctx.restore();
} catch (e) { console.warn("logo not drawn:", e.message); }

// text
ctx.shadowColor = "transparent";
ctx.fillStyle = "#ffffff";
ctx.font = `700 96px ${FAMILY}`;
ctx.fillText("爱思助手", 90, 380);

ctx.font = `600 40px ${FAMILY}`;
ctx.fillStyle = "rgba(255,255,255,0.95)";
ctx.fillText("安全好用的苹果设备管理软件", 92, 452);

ctx.font = `500 30px ${FAMILY}`;
ctx.fillStyle = "rgba(255,255,255,0.85)";
ctx.fillText("验机 · 刷机 · 数据备份 · 铃声制作   |   Windows / Mac / iOS 官方下载", 92, 520);

// bottom chip
ctx.fillStyle = "rgba(255,255,255,0.16)";
const chipW = 250, chipH = 58, cx = 92, cy = 552;
ctx.beginPath();
ctx.roundRect ? ctx.roundRect(cx, cy, chipW, chipH, 29) : ctx.rect(cx, cy, chipW, chipH);
ctx.fill();
ctx.fillStyle = "#ffffff";
ctx.font = `700 26px ${FAMILY}`;
ctx.fillText("永久免费下载", cx + 40, cy + 39);

const out = join(root, "assets/img/og-image.png");
writeFileSync(out, canvas.toBuffer("image/png"));
console.log("✔ OG image written:", out, `(font: ${FAMILY})`);
