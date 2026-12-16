import { chromium } from "playwright";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

const htmlPath = path.join(projectRoot, "CLIENT_REQUIREMENTS_FORM.html");
const outputPath = path.join(projectRoot, "CLIENT_REQUIREMENTS_FORM.pdf");

(async () => {
  console.log("Launching Chromium...");
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage({
      viewport: { width: 1240, height: 1754 }, // A4 proportions
    });

    // Load the HTML file
    await page.goto(`file://${htmlPath}`, {
      waitUntil: "networkidle",
    });

    console.log("Generating PDF...");

    // Generate PDF with A4 page size
    await page.pdf({
      path: outputPath,
      format: "A4",
      margin: {
        top: "0mm",
        bottom: "0mm",
        left: "0mm",
        right: "0mm",
      },
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });

    console.log(`✅ PDF generated successfully: ${outputPath}`);
  } catch (err) {
    console.error("❌ Failed to generate PDF:", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
