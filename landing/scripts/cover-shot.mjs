// Chụp covers-src/<slug>.html thành public/blog/covers/<slug>.png, 6 trang song song.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
export const CHROME = [process.env.CHROME, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', '/opt/pw-browsers/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((f) => f && fs.existsSync(f));
export async function shoot(browser, slugs) {
  const todo = [...slugs];
  await Promise.all(Array.from({ length: Math.min(6, todo.length) }, async () => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    for (let s; (s = todo.shift());) {
      const f = path.resolve('covers-src', s + '.html');
      if (!fs.existsSync(f)) { console.log('Bỏ qua, không có source:', s); continue; }
      await page.goto(pathToFileURL(f).href, { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 5000))]));
      // Phông tải xong mới co chữ cho vừa khung
      const bad = await page.evaluate(() => {
        const h = document.querySelector('h1'), e = h?.firstElementChild;
        if (e?.tagName === 'SPAN') for (let z = 66; z >= 40; z--) { h.style.fontSize = z + 'px'; if (e.offsetHeight <= 380 && e.scrollWidth <= 440 && e.offsetWidth <= 440) break; }
        const out = [];
        for (const t of document.querySelectorAll('svg.art text')) { const b = t.getBoundingClientRect(); if (b.width && (b.left < 552 || b.right > 1136 || b.top < 76 || b.bottom > 548)) out.push(t.textContent); }
        if (![...document.fonts].some((x) => x.status === 'loaded')) out.push('CHƯA TẢI ĐƯỢC PHÔNG');
        return out;
      });
      if (bad.length) console.log('Chữ tràn khung:', s, bad.join(' | '));
      await page.screenshot({ path: path.resolve('public/blog/covers', s + '.png'), type: 'png' });
    }
  }));
}
