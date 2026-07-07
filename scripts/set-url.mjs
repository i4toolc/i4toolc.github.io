// Rewrite the site's canonical / OG / sitemap base URL in one shot.
//
// Usage:
//   node scripts/set-url.mjs https://<user>.github.io/<repo>
//   node scripts/set-url.mjs https://your-domain.com
//
// Pass the FINAL public base URL WITHOUT a trailing slash.
// For a GitHub project page that's  https://<user>.github.io/<repo>
// For a custom domain / user page that's  https://<domain>  (base = site root)

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PLACEHOLDER = "https://your-username.github.io/i4tools";
const target = (process.argv[2] || "").replace(/\/+$/, "");

if (!/^https?:\/\/.+/.test(target)) {
  console.error("✗ Please pass the final base URL, e.g.:\n" +
    "  node scripts/set-url.mjs https://myname.github.io/i4tools");
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = [
  "index.html", "404.html", "robots.txt", "sitemap.xml", "llms.txt", "README.md",
];

let total = 0;
for (const f of files) {
  const p = join(root, f);
  let src;
  try { src = readFileSync(p, "utf8"); } catch { continue; }
  const count = src.split(PLACEHOLDER).length - 1;
  if (count > 0) {
    writeFileSync(p, src.split(PLACEHOLDER).join(target));
    total += count;
    console.log(`  ${f.padEnd(16)} ${count} replaced`);
  }
}
console.log(`✔ Done. ${total} occurrences → ${target}`);
console.log("Next: regenerate nothing needed; just commit & push.");
