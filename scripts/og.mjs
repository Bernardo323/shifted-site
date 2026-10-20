// Gera public/og.png (1200×630) para a partilha do link (Open Graph).
// Uso: npm run og — só é preciso repetir se o slogan ou o logótipo mudarem.
// Lê o slogan de src/data/shifted.ts (Node 22.18 ou mais recente lê TypeScript diretamente).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const { brand } = await import(pathToFileURL(resolve('src/data/shifted.ts')).href);
const logo = JSON.parse(readFileSync(resolve('src/components/logo-paths.json'), 'utf8'));
const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(resolve('node_modules', pkg, 'files', file)).toString('base64')}`;
const [first, second] = brand.slogan.en.split(/(?<=\.) /);

const html = `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><style>
@font-face{font-family:Syne;font-weight:400 800;src:url(${font('@fontsource-variable/syne', 'syne-latin-wght-normal.woff2')})}
@font-face{font-family:Manrope;font-weight:200 800;src:url(${font('@fontsource-variable/manrope', 'manrope-latin-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#1D0F29;color:#F8EFF4;font-family:Manrope;position:relative}
.glow{position:absolute;border-radius:50%;filter:blur(90px)}
.g1{width:560px;height:560px;right:120px;top:120px;background:rgba(255,138,107,.38)}
.g2{width:560px;height:560px;right:-160px;top:-40px;background:rgba(205,180,255,.30)}
.seam{position:absolute;inset:0}
main{position:absolute;left:84px;top:78px;right:84px}
svg.logo{height:52px;width:auto;display:block}
h1{font-family:Syne;font-weight:800;font-size:80px;line-height:1;letter-spacing:-.025em;margin-top:60px}
h1 span{display:block;background:linear-gradient(90deg,#FF9C82,#CDB4FF);-webkit-background-clip:text;color:transparent;padding-bottom:6px}
p{font-size:30px;font-weight:600;margin-top:22px}
small{position:absolute;left:84px;bottom:56px;font-size:20px;color:#C8B5D1}
</style></head><body>
<div class="glow g1"></div><div class="glow g2"></div>
<svg class="seam" viewBox="0 0 1200 630" preserveAspectRatio="none"><polygon points="860,630 1200,330 1200,630" fill="#4A2468"/><polygon points="848,630 1200,318 1200,330 860,630" fill="#CDB4FF"/></svg>
<main>
<svg class="logo" viewBox="-1 -79 456 86"><g transform="translate(-15.5 -76.8) scale(.84)" fill="none" stroke-width="${logo.symbol.strokeWidth}"><path d="${logo.symbol.top}" stroke="#FF8A6B"/><path d="${logo.symbol.bottom}" stroke="#F8EFF4"/></g><path d="${logo.wordmark.d}" fill="#F8EFF4" transform="translate(65.6 0)"/></svg>
<h1 lang="en">${first}<span>${second}</span></h1>
<p>${brand.slogan.pt}.</p>
</main>
<small>Projeto académico · ESGHT/UAlg · simulador CESIM Marketing · Loja de demonstração</small>
</body></html>`;

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve('public/og.png') });
await browser.close();
console.log('public/og.png criado (1200×630).');
