import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const logoData = fs
  .readFileSync(path.join(root, "public/images/logo.png"))
  .toString("base64");
const fontData = fs
  .readFileSync(path.join(root, "public/fonts/mistral.woff2"))
  .toString("base64");

const browser = await chromium.launch({ channel: "chrome" });

// 1200 x 630 social sharing image using the existing logo and brand colours.
const ogPage = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await ogPage.setContent(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: "Mistral";
    src: url(data:font/woff2;base64,${fontData}) format("woff2");
    font-weight: 400;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    font-family: "Segoe UI", Arial, Helvetica, sans-serif;
    color: #f5f1e8;
    background: #111110;
  }
  .card {
    position: relative;
    width: 1200px;
    height: 630px;
    padding: 52px 72px 46px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(circle at 90% 8%, rgba(212, 175, 55, 0.24), transparent 42%),
      radial-gradient(circle at 4% 100%, rgba(103, 26, 34, 0.62), transparent 48%),
      #111110;
    overflow: hidden;
  }
  .grid {
    position: absolute;
    inset: 0;
    opacity: 0.06;
    background-image:
      linear-gradient(to right, #fff 1px, transparent 1px),
      linear-gradient(to bottom, #fff 1px, transparent 1px);
    background-size: 56px 56px;
  }
  .top, .bottom { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 22px; }
  .brand img { width: 96px; height: 96px; object-fit: contain; }
  .brand-name { font-family: "Mistral", "Brush Script MT", cursive; font-size: 62px; line-height: 0.9; color: #e7cf72; }
  .brand-sub { margin-top: 8px; font-size: 14px; letter-spacing: 0.24em; text-transform: uppercase; color: #d4af37; font-weight: 700; }
  .url { font-size: 20px; font-weight: 700; letter-spacing: 0.04em; color: #f5f1e8; border: 1px solid rgba(212,175,55,0.5); border-radius: 999px; padding: 10px 22px; }
  .middle { position: relative; z-index: 1; max-width: 1010px; }
  .kicker { display: flex; align-items: center; gap: 14px; font-size: 17px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: #e7cf72; margin-bottom: 18px; }
  .kicker::before { content: ""; width: 42px; height: 2px; background: #d4af37; }
  h1 { font-family: "Arial Narrow", "Segoe UI", Arial, sans-serif; font-size: 82px; line-height: 0.98; font-weight: 800; letter-spacing: -0.02em; color: #f5f1e8; text-transform: uppercase; }
  h1 span { color: #d4af37; }
  p { margin-top: 22px; font-size: 25px; line-height: 1.42; color: rgba(245, 241, 232, 0.78); max-width: 930px; }
  .bottom { font-size: 17px; font-weight: 600; letter-spacing: 0.03em; color: rgba(245, 241, 232, 0.68); }
  .bottom strong { color: #e7cf72; }
  .dot { margin: 0 10px; color: rgba(212,175,55,0.7); }
</style>
</head>
<body>
  <div class="card">
    <div class="grid"></div>
    <div class="top">
      <div class="brand">
        <img src="data:image/png;base64,${logoData}" alt="Guruji Prints logo" />
        <div>
          <div class="brand-name">Guruji Prints</div>
          <div class="brand-sub">Publishers and Printers</div>
        </div>
      </div>
      <div class="url">gurujiprints.bond</div>
    </div>
    <div class="middle">
      <div class="kicker">Printing &nbsp;•&nbsp; Designing &nbsp;•&nbsp; Publishing</div>
      <h1>Printing. Designing.<br /><span>Publishing.</span></h1>
      <p>Professional printing, graphic designing and publishing services in Laxmi Nagar, New Delhi.</p>
    </div>
    <div class="bottom">
      <span>Book Printing<span class="dot">•</span>Catalogue Design<span class="dot">•</span>Branding<span class="dot">•</span>Custom Printing</span>
      <span><strong>Since 2009</strong></span>
    </div>
  </div>
</body>
</html>`);
await ogPage.evaluate(() => document.fonts.ready);
await ogPage.screenshot({
  path: path.join(root, "public/images/og-image.jpg"),
  type: "jpeg",
  quality: 90,
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
console.log("public/images/og-image.jpg");

// 180 x 180 Apple touch icon with a solid dark background.
const iconPage = await browser.newPage({
  viewport: { width: 180, height: 180 },
  deviceScaleFactor: 1,
});
await iconPage.setContent(`<!doctype html>
<html><head><style>
  * { margin: 0; padding: 0; }
  html, body { width: 180px; height: 180px; background: #111110; overflow: hidden; }
  body { display: flex; align-items: center; justify-content: center; }
  img { width: 154px; height: 154px; object-fit: contain; }
</style></head><body>
  <img src="data:image/png;base64,${logoData}" alt="" />
</body></html>`);
await iconPage.screenshot({
  path: path.join(root, "src/app/apple-icon.png"),
  type: "png",
  clip: { x: 0, y: 0, width: 180, height: 180 },
});
console.log("src/app/apple-icon.png");

await browser.close();
