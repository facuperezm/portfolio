import { chromium } from "playwright";
import { spawn, type ChildProcess } from "child_process";
import { resolve } from "path";

const PORT = 3000;
const RESUME_URL = `http://localhost:${PORT}/resume`;
const OUTPUT_PATH = resolve(__dirname, "../public/facundo-perez-montalvo-resume.pdf");

async function isServerRunning(): Promise<boolean> {
  try {
    const res = await fetch(RESUME_URL);
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForServer(timeout = 30_000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await isServerRunning()) return;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Dev server did not start within ${timeout / 1000}s`);
}

async function main() {
  let devServer: ChildProcess | null = null;

  const serverAlreadyRunning = await isServerRunning();
  if (!serverAlreadyRunning) {
    console.log("Starting dev server...");
    devServer = spawn("pnpm", ["dev"], {
      cwd: resolve(__dirname, ".."),
      stdio: "pipe",
    });
    await waitForServer();
    console.log("Dev server ready.");
  }

  try {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.emulateMedia({
      colorScheme: "light",
      reducedMotion: "reduce",
      media: "print",
    });

    // "load" rather than "networkidle": analytics beacons can stall the latter.
    await page.goto(RESUME_URL, { waitUntil: "load", timeout: 60_000 });

    const fontInfo = await page.evaluate(async () => {
      await document.fonts.ready;
      const loaded = [...document.fonts]
        .filter((f) => f.status === "loaded")
        .map((f) => `${f.family} ${f.weight} ${f.style}`);
      const sheet = document.querySelector(".resume-sheet");
      const family = sheet
        ? getComputedStyle(sheet).fontFamily
        : "missing .resume-sheet";
      const opacity = sheet ? getComputedStyle(sheet).opacity : "missing";
      return { family, loaded, opacity };
    });
    console.log("Computed resume font-family:", fontInfo.family);
    console.log("Loaded fonts:", fontInfo.loaded.join(" | ") || "(none)");
    console.log("Resume opacity:", fontInfo.opacity);
    const fontOk =
      /inter|fontresume/i.test(fontInfo.family) ||
      fontInfo.loaded.some((f) => /inter|fontresume/i.test(f));
    if (!fontOk) {
      throw new Error(
        `Resume font did not load (family=${fontInfo.family}). Refusing to write a fallback PDF.`,
      );
    }
    if (fontInfo.opacity !== "1") {
      throw new Error(
        `Resume was not fully opaque (opacity=${fontInfo.opacity}). Refusing to write a faded PDF.`,
      );
    }

    await page.pdf({
      path: OUTPUT_PATH,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: false,
      headerTemplate: "",
      footerTemplate: "",
      // Chromium emits a blank PDF if we rely on @page { margin: 0 } alone
      // (preferCSSPageSize) after switching to web fonts. Explicit margins
      // keep Inter embedded as CID TrueType and the page non-empty.
      margin: { top: "12mm", bottom: "12mm", left: "16mm", right: "16mm" },
    });

    console.log(`PDF saved to ${OUTPUT_PATH}`);
    await browser.close();
  } finally {
    if (devServer) {
      devServer.kill();
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
