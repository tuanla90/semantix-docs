// Dùng: node tools/stills.mjs <bundleDir> <Comp> <outdir> <frame...>  — chụp nhiều khung với CÙNG một trình duyệt (JOBS trang song song, mặc định 2).
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { openBrowser, selectComposition, renderStill } = require("@remotion/renderer");
const [bundle, id, out, ...frames] = process.argv.slice(2);
const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell" });
let bad = 0;
try {
  const composition = await selectComposition({ serveUrl: bundle, id, puppeteerInstance: browser, logLevel: "error", browserExecutable: "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell" });
  const q = frames.map(Number);
  await Promise.all(Array.from({ length: Number(process.env.JOBS || 2) }, async () => {
    for (let f; (f = q.shift()) !== undefined; ) await renderStill({ serveUrl: bundle, composition, frame: f, scale: 0.5, output: `${out}/f${String(f).padStart(5, "0")}.png`, puppeteerInstance: browser, logLevel: "error", browserExecutable: "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell" }).catch((e) => { bad++; console.log("fail", f, e.message); });
  }));
} finally { await browser.close({ silent: true }).catch(() => browser.close(true)); }
process.exit(bad ? 1 : 0);
