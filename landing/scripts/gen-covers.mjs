// Sinh bìa blog (PNG) theo nhận diện Semanio: khung bong bóng chat lấy từ logo, màu phẳng, nền nhạt theo chuyên mục.
// Hình từng bài: cover-art.mjs · bộ nét: cover-kit.mjs · source HTML: covers-src/<slug>.html
// Chạy:  node scripts/gen-covers.mjs [slug ...]      (không slug = toàn bộ, ghi đè cả source đã sửa tay)
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import art from './cover-art.mjs';
import { LOGO, B, I, M, bub } from './cover-kit.mjs';
import { CHROME, shoot } from './cover-shot.mjs';

const ROOT = process.cwd(), SRC = path.join(ROOT, 'covers-src');
// chuyên mục -> [nền bìa, màu nhấn, nền nhạt trong hình]
const CAT = {
  'Kiến Thức Nền Tảng': ['#dbe5ff', '#3257e8', '#d5dffc'],
  'Phân Tích Dữ Liệu': ['#d3eee5', '#0f9b7a', '#cdebe1'],
  'Hướng Dẫn Thực Chiến': ['#f7e8ba', '#a87400', '#f5e2a8'],
  'AI & Công Nghệ': ['#ecdff8', '#9142c4', '#e6d3f5'],
  'So Sánh & Lựa Chọn': ['#ffe0cc', '#d45f0c', '#ffd8bf'],
  'Câu Chuyện & Use Case': ['#fbdadf', '#c93a58', '#f9d0d7'],
};
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(art);
for (const slug of slugs) {
  const md = [`src/content/blog/${slug}.md`, `drafts/${slug}.md`].map((f) => path.join(ROOT, f)).find(fs.existsSync);
  if (!md || !art[slug]) { console.error('Thiếu bài hoặc hình:', slug); process.exitCode = 1; continue; }
  const cat = /^category:\s*"?(.*?)"?\s*$/m.exec(fs.readFileSync(md, 'utf8'))[1];
  const [bg, A, S] = CAT[cat], [title, draw] = art[slug];
  fs.writeFileSync(path.join(SRC, slug + '.html'), `<!doctype html><meta charset="utf-8"><title>${slug}</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;700;800&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:${bg};color:${I};font-family:'Be Vietnam Pro',sans-serif;position:relative;overflow:hidden}
.mark{position:absolute;left:64px;top:84px;width:52px;height:52px}
.kicker{position:absolute;left:132px;top:84px;height:52px;display:flex;align-items:center;font-size:24px;font-weight:700;color:color-mix(in srgb,${A} 72%,${I})}
h1{position:absolute;left:64px;top:156px;width:440px;height:390px;display:flex;align-items:center;font-weight:800;font-size:66px;line-height:1.14;letter-spacing:-.025em;text-wrap:balance}h1 i{font-style:normal;white-space:nowrap}
.foot{position:absolute;left:64px;bottom:14px;font-size:22px;font-weight:700;color:${M}}
svg.art{position:absolute;left:0;top:0}svg text{font-family:'Be Vietnam Pro',sans-serif;letter-spacing:-.01em}
</style>
<svg class="mark" viewBox="3 4 90 88"><path d="${LOGO}" fill="${B}"/></svg><div class="kicker">${cat.replace('&', '&amp;')}</div>
<h1><span>${title.replace(/Text-to-SQL|A\/B test|AI BI/g, '<i>$&</i>')}</span></h1><div class="foot">Tuấn LA Lab</div>
<svg class="art" width="1200" height="630" viewBox="0 0 1200 630">${bub(540, 76, 604, 464, 'R', '#ffffff', { rx: 44 })}<g transform="translate(582 118)">${draw(A, S)}</g></svg>
<script>(()=>{const h=document.querySelector('h1'),s=h.firstElementChild;let z=66;while(z>40&&(s.offsetHeight>380||s.scrollWidth>440||s.offsetWidth>440))h.style.fontSize=--z+'px'})()</script>
`);
}
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--hide-scrollbars'] });
await shoot(browser, slugs.filter((s) => art[s]));
await browser.close();
console.log(`Xong ${slugs.length} bìa.`);
