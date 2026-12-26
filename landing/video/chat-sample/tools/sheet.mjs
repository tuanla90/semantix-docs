// Chụp cả video thành một tờ: node tools/sheet.mjs <bundle> <outdir> <giây mỗi khung> <Comp...>  → <outdir>/<Comp>.png (6 cột)
import { createRequire } from "module";
import { execFileSync } from "child_process";
import fs from "fs";
const { openBrowser, selectComposition, renderFrames } = createRequire(import.meta.url)("@remotion/renderer");
const [serveUrl, out, giay, ...ids] = process.argv.slice(2);
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const q = [...ids];
await Promise.all(Array.from({ length: Math.min(4, ids.length) }, async () => {
  const browser = await openBrowser("chrome", { browserExecutable });
  for (let id; (id = q.shift()); ) {
    const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, logLevel: "error" }), outputDir = `${out}/${id}`;
    fs.rmSync(outputDir, { recursive: true, force: true }); fs.mkdirSync(outputDir, { recursive: true });
    const every = Math.round(Number(giay) * 30);
    await renderFrames({ serveUrl, composition, inputProps: {}, outputDir, everyNthFrame: every, frameRange: [Math.min(75, every - 1), composition.durationInFrames - 1], imageFormat: "jpeg", jpegQuality: 88, scale: 0.25, concurrency: 1, puppeteerInstance: browser, logLevel: "error", muted: true, onStart: () => {}, onFrameUpdate: () => {} });
    const n = fs.readdirSync(outputDir).length;
    execFileSync("ffmpeg", ["-v", "error", "-y", "-pattern_type", "glob", "-i", `${outputDir}/*.jpeg`, "-vf", `scale=320:180,tile=6x${Math.ceil(n / 6)}:padding=3:color=red`, "-frames:v", "1", `${out}/${id}.png`]);
    console.log(id, n);
  }
  await browser.close({ silent: true }).catch(() => {});
}));
process.exit(0);
