// Đo vùng hình của từng cảnh: node tools/fit.mjs <bundle> <Comp> <outdir>. Gọi qua tools/fit.py.
import { createRequire } from "module";
import fs from "fs";
const { openBrowser, selectComposition, renderFrames } = createRequire(import.meta.url)("@remotion/renderer");
const [serveUrl, id, out] = process.argv.slice(2);
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browser = await openBrowser("chrome", { browserExecutable });
const phases = new Set();
try {
  for (const [mode, everyNthFrame] of [["trong", 10], ["ngoai", 30]]) {
    const inputProps = { do: mode }, composition = await selectComposition({ serveUrl, id, inputProps, puppeteerInstance: browser, logLevel: "error" });
    const outputDir = `${out}/${mode}`; fs.mkdirSync(outputDir, { recursive: true });
    await renderFrames({ serveUrl, composition, inputProps, outputDir, everyNthFrame, imageFormat: "jpeg", jpegQuality: 90, scale: 0.25, concurrency: 1, puppeteerInstance: browser, logLevel: "error", muted: true, onStart: () => {}, onFrameUpdate: () => {},
      onBrowserLog: (l) => { if (l.text.startsWith("FIT|")) phases.add(l.text); } });
  }
  fs.writeFileSync(`${out}/phases.txt`, [...phases].join("\n"));
} finally { await browser.close({ silent: true }).catch(() => {}); }
process.exit(0);
