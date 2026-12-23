import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const imagesDir = path.join(root, "public/images");
const outDir = path.join(imagesDir, "books-3d");

// Crop each source to its front cover only. Values are fractions of the source image.
// Full wraparound covers (1400px wide) are split into back, spine and right-hand front cover.
const CROPS = {
  "suprabhat-title.jpg": { x: 0.523, y: 0, w: 0.477, h: 1 },
  "suprabhat-dwitiya.jpg": { x: 0.532, y: 0, w: 0.468, h: 1 },
  "book-cover-ramayan.jpg": { x: 0.512, y: 0, w: 0.488, h: 1 },
  // Wrap: back 680px, spine 40px, front 680px.
  "book-devotees-of-lord-krishna.jpg": { x: 720 / 1400, y: 0, w: 680 / 1400, h: 1 },
  // Wrap: back 640px, spine 120px, front 640px.
  "book-modern-dictionary-of-thoughts.jpg": { x: 760 / 1400, y: 0, w: 640 / 1400, h: 1 },
  // Wrap: back 632px, spine 126px, front 642px.
  "book-nuances-predictive-astrology.jpg": { x: 758 / 1400, y: 0, w: 642 / 1400, h: 1 },
  // Wrap: back 648px, spine 101px, front 651px.
  "book-paramanand-sagar.jpg": { x: 749 / 1400, y: 0, w: 651 / 1400, h: 1 },
};

// Keep this book as supplied by the client; do not turn it into a 3D mockup.
const KEEP_ORIGINAL = new Set(["book-ias-mains-2026.jpg"]);

// Real spine strips for wraparound covers, so the spine design and thickness match the book.
const SPINES = {
  "book-devotees-of-lord-krishna.jpg": { x: 680 / 1400, y: 0, w: 40 / 1400, h: 1 },
  "book-modern-dictionary-of-thoughts.jpg": { x: 640 / 1400, y: 0, w: 120 / 1400, h: 1 },
  "book-nuances-predictive-astrology.jpg": { x: 632 / 1400, y: 0, w: 126 / 1400, h: 1 },
  "book-paramanand-sagar.jpg": { x: 648 / 1400, y: 0, w: 101 / 1400, h: 1 },
};

const requested = process.argv.slice(2);
const sources = [
  "suprabhat-title.jpg",
  "suprabhat-dwitiya.jpg",
  ...fs
    .readdirSync(imagesDir)
    .filter((name) => /^book-.*\.(jpe?g|png)$/i.test(name))
    .filter((name) => !KEEP_ORIGINAL.has(name))
    .sort(),
].filter(
  (name) =>
    requested.length === 0 ||
    requested.includes(name) ||
    requested.includes(name.replace(/\.[^.]+$/, ""))
);

const STAGE_W = 1200;
const STAGE_H = 900;

const pageCss = `
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: ${STAGE_W}px; height: ${STAGE_H}px; background: transparent; overflow: hidden; }
  #stage { position: relative; width: ${STAGE_W}px; height: ${STAGE_H}px; overflow: hidden; background: transparent; }
  .ground-shadow {
    position: absolute; left: 50%; border-radius: 50%; pointer-events: none;
  }
  .shadow-soft {
    height: 48px; bottom: 58px;
    background: radial-gradient(ellipse at center, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.3) 34%, rgba(0,0,0,0.1) 64%, rgba(0,0,0,0) 80%);
    filter: blur(7px);
  }
  .shadow-contact {
    height: 16px; bottom: 84px;
    background: radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.22) 48%, rgba(0,0,0,0) 78%);
    filter: blur(5px);
  }
  .book-scene {
    position: absolute; left: 50%; bottom: 92px;
    perspective: 2400px; perspective-origin: 48% 42%;
  }
  .book {
    position: relative; width: 100%; height: 100%;
    transform-style: preserve-3d;
    transform: rotateY(21deg) rotateX(2deg) rotateZ(-0.5deg);
  }
  .front {
    position: absolute; inset: 0;
    background-size: cover; background-position: center; background-repeat: no-repeat;
    border-radius: 2px 5px 5px 2px;
    transform: translateZ(0.2px);
    box-shadow: 0 0 0 1px rgba(0,0,0,0.12), 0 0 0 3px rgba(255,255,255,0.08);
  }
  .front::before {
    content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    background:
      linear-gradient(to right, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.12) 1.6%, rgba(255,255,255,0.16) 3.2%, rgba(255,255,255,0) 7%),
      linear-gradient(to right, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 9%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.14) 100%),
      linear-gradient(to bottom, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 5%, rgba(0,0,0,0) 93%, rgba(0,0,0,0.16) 100%);
  }
  .spine {
    position: absolute; top: 0; height: 100%;
    transform-origin: right center;
    transform: rotateY(-90deg);
    background-repeat: no-repeat;
    background-size: auto 100%, auto 100%;
    background-position: left center, left center;
    border-radius: 3px 0 0 3px;
    overflow: hidden;
    box-shadow: inset 0 0 0 1px rgba(0,0,0,0.28);
  }
  .spine::after {
    content: ""; position: absolute; inset: 0;
    background:
      linear-gradient(to right, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.3) 12%, rgba(255,255,255,0.22) 38%, rgba(255,255,255,0.05) 58%, rgba(0,0,0,0.2) 82%, rgba(0,0,0,0.56) 100%),
      linear-gradient(to bottom, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 4%, rgba(0,0,0,0) 95%, rgba(0,0,0,0.22) 100%);
  }
  .spine::before {
    content: ""; position: absolute; top: 0; right: 1px; width: 2px; height: 100%;
    background: rgba(255,255,255,0.24); z-index: 1;
  }
`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: STAGE_W, height: STAGE_H },
  deviceScaleFactor: 1,
});
await page.setContent(
  `<!doctype html><html><head><style>${pageCss}</style></head><body><div id="stage"></div></body></html>`
);

fs.mkdirSync(outDir, { recursive: true });

for (const source of sources) {
  const base = source.replace(/\.[^.]+$/, "");
  const mime = /\.png$/i.test(source) ? "image/png" : "image/jpeg";
  const dataUrl = `data:${mime};base64,${fs.readFileSync(path.join(imagesDir, source)).toString("base64")}`;
  const crop = CROPS[source] || { x: 0, y: 0, w: 1, h: 1 };
  const spineCrop = SPINES[source] || null;

  await page.evaluate(async ({ dataUrl, crop, spineCrop }) => {
    const stage = document.getElementById("stage");
    const img = new Image();
    img.src = dataUrl;
    await img.decode();

    const drawCrop = (area) => {
      const sx = Math.round(img.naturalWidth * area.x);
      const sy = Math.round(img.naturalHeight * area.y);
      const sw = Math.round(img.naturalWidth * area.w);
      const sh = Math.round(img.naturalHeight * area.h);
      const canvas = document.createElement("canvas");
      canvas.width = sw;
      canvas.height = sh;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
      return { url: canvas.toDataURL("image/jpeg", 0.95), sw, sh };
    };

    const coverCrop = drawCrop(crop);
    const cover = coverCrop.url;
    const sw = coverCrop.sw;
    const sh = coverCrop.sh;
    const spineCropImage = spineCrop ? drawCrop(spineCrop) : null;

    const aspect = sw / sh;
    const maxW = 840;
    const maxH = 716;
    let H = maxH;
    let W = H * aspect;
    if (W > maxW) {
      W = maxW;
      H = W / aspect;
    }
    // Use the real spine width when a spine strip exists; otherwise keep the old estimate.
    const T = spineCropImage
      ? H * (spineCropImage.sw / spineCropImage.sh)
      : Math.max(30, Math.min(52, W * 0.082));
    const spineStyle = spineCropImage
      ? `left:-${T}px; width:${T}px; background-image:url('${spineCropImage.url}'); background-size:100% 100%; background-position:center;`
      : `left:-${T}px; width:${T}px; background-image: linear-gradient(to right, rgba(0,0,0,0.15), rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.3)), url('${cover}');`;

    stage.innerHTML = `
      <div class="ground-shadow shadow-soft" style="width:${W * 1.06 + 70}px; margin-left:-${(W * 1.06 + 70) / 2 + 8}px;"></div>
      <div class="ground-shadow shadow-contact" style="width:${W * 0.72}px; margin-left:-${W * 0.72 / 2 + T * 0.7}px;"></div>
      <div class="book-scene" style="width:${W}px; height:${H}px; margin-left:-${W / 2}px;">
        <div class="book">
          <div class="spine" style="${spineStyle}"></div>
          <div class="front" style="background-image: url('${cover}');"></div>
        </div>
      </div>
    `;

    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve(null)))
    );
  }, { dataUrl, crop, spineCrop });

  const png = await page.screenshot({
    clip: { x: 0, y: 0, width: STAGE_W, height: STAGE_H },
    omitBackground: true,
    type: "png",
  });

  // Convert to WebP with transparency through the browser canvas.
  const webpB64 = await page.evaluate(async (pngB64) => {
    const img = new Image();
    img.src = "data:image/png;base64," + pngB64;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    c.getContext("2d").drawImage(img, 0, 0);
    return c.toDataURL("image/webp", 0.9).split(",")[1];
  }, png.toString("base64"));

  fs.writeFileSync(path.join(outDir, `${base}.webp`), Buffer.from(webpB64, "base64"));
  console.log(`${base}.webp`);
}

await browser.close();
console.log(`Rendered ${sources.length} book mockups to ${outDir}`);
