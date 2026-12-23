// Audits the built static HTML and SEO routes for the WWW canonical domain.
import fs from "node:fs";
import path from "node:path";

const ROOT = ".next/server/app";
const WWW = "https://www.gurujiprints.bond";

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT).filter((f) => f.endsWith(".html"));
let problems = 0;

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const rel = file.replace(/\\/g, "/").replace(`${ROOT}/`, "");
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  const ogUrl = (html.match(/property="og:url" content="([^"]+)"/) || [])[1];
  const ogImage = (html.match(/property="og:image" content="([^"]+)"/) || [])[1];
  const twitterImage = (html.match(/name="twitter:image" content="([^"]+)"/) || [])[1];
  const bad = [...html.matchAll(/https?:\/\/(?!www\.)[a-z0-9.-]*gurujiprints\.bond/g)].map((m) => m[0]);

  console.log(`\n${rel}`);
  console.log(`  canonical:     ${canonical || "MISSING"}`);
  console.log(`  og:url:        ${ogUrl || "MISSING"}`);
  console.log(`  og:image:      ${ogImage || "MISSING"}`);
  console.log(`  twitter:image: ${twitterImage || "MISSING"}`);
  if (bad.length) console.log(`  NON-WWW URLs:  ${[...new Set(bad)].join(", ")}`);

  const all = [canonical, ogUrl, ogImage, twitterImage].filter(Boolean);
  const ok = (u) => u === WWW || u.startsWith(`${WWW}/`);
  if (all.length !== 4 || all.some((u) => !ok(u))) problems++;
  if (bad.length) problems++;
}

console.log("\n--- sitemap.xml ---");
const sitemap = fs.readFileSync(`${ROOT}/sitemap.xml.body`, "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
urls.forEach((u) => console.log(`  ${u.startsWith(`${WWW}/`) ? "OK  " : "BAD "} ${u}`));

console.log("\n--- robots.txt ---");
console.log(fs.readFileSync(`${ROOT}/robots.txt.body`, "utf8").trim());

console.log(`\nPages with problems: ${problems}`);
process.exit(problems ? 1 : 0);
