// Render lại bìa từ source đã sửa tay: covers-src/<slug>.html -> public/blog/covers/<slug>.png
// Chạy:  node scripts/render-cover.mjs <slug> [slug ...]
import puppeteer from 'puppeteer-core';
import { CHROME, shoot } from './cover-shot.mjs';
const slugs = process.argv.slice(2);
if (!slugs.length) { console.error('Cần ít nhất 1 slug. Vd: node scripts/render-cover.mjs cohort-analysis'); process.exit(1); }
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--hide-scrollbars'] });
await shoot(browser, slugs);
await browser.close();
console.log('Xong.');
