// Capturas de ecrã das páginas exportadas (SPEC, secção 9).
// Uso: npm run build && npm run capturas -- / /telemoveis
// Guarda em capturas/ e falha se houver erros na consola ou scroll horizontal.
// Usa o Chromium do Playwright se existir; senão o Chrome instalado (ou CHROMIUM_PATH).
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright';

const OUT = resolve('out');
const DEST = resolve('capturas');
const SIZES = [[1920, 1080], [390, 844]];
const THEMES = ['light', 'dark'];
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff',
};

if (!existsSync(OUT)) {
  console.error('Não encontrei out/. Corre primeiro: npm run build');
  process.exit(1);
}

// Servidor estático mínimo para out/ (/rota → rota.html, como na Vercel e no `npx serve out`)
function findFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/\/+$/, '') || '/index';
  for (const candidate of [clean, `${clean}.html`, join(clean, 'index.html')]) {
    const file = join(OUT, candidate);
    if (file.startsWith(OUT) && existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

const server = createServer((req, res) => {
  const file = findFile(req.url ?? '/');
  const status = file ? 200 : 404;
  const body = file ?? join(OUT, '404.html');
  res.writeHead(status, { 'Content-Type': TYPES[extname(body)] ?? 'application/octet-stream' });
  createReadStream(body).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;

async function launch() {
  if (process.env.CHROMIUM_PATH) return chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    return await chromium.launch();
  } catch {
    return chromium.launch({ channel: 'chrome' });
  }
}

const routes = process.argv.slice(2).filter((arg) => arg.startsWith('/'));
mkdirSync(DEST, { recursive: true });
const browser = await launch();
let problems = 0;

for (const route of routes.length ? routes : ['/']) {
  for (const [width, height] of SIZES) {
    for (const theme of THEMES) {
      const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme });
      const errors = [];
      // Recursos em falta aparecem com o URL (a mensagem da consola não o traz)
      page.on('response', (res) => res.status() >= 400 && errors.push(`${res.status()} ${res.url().replace(base, '')}`));
      page.on('console', (msg) => msg.type() === 'error' && !msg.text().startsWith('Failed to load resource') && errors.push(msg.text()));
      page.on('pageerror', (err) => errors.push(err.message));
      await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200); // fim das animações de entrada
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const name = `${route === '/' ? 'inicio' : route.slice(1).replaceAll('/', '_')}-${width}x${height}-${theme === 'light' ? 'claro' : 'escuro'}.png`;
      await page.screenshot({ path: join(DEST, name), fullPage: true });
      const notes = [...errors.map((e) => `erro: ${e}`), ...(overflow > 0 ? [`scroll horizontal de ${overflow}px`] : [])];
      problems += notes.length;
      console.log(`${notes.length ? '✗' : '✓'} ${name}${notes.length ? '\n    ' + notes.join('\n    ') : ''}`);
      await page.close();
    }
  }
}

await browser.close();
server.close();
console.log(problems ? `\n${problems} problema(s) encontrados.` : `\nCapturas em ${DEST}, sem erros.`);
process.exit(problems ? 1 : 0);
