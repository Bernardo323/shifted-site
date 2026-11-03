// Capturas de ecrã das páginas exportadas (SPEC, secção 9).
// Uso: npm run build && npm run capturas -- / /telemoveis
//      npm run capturas -- /rota-que-nao-existe   (o 404 do próprio documento é esperado)
//      npm run capturas -- "/?apresentacao=1"   (modo apresentação)
//      npm run capturas -- --estados   (cores de cada modelo, carrinho com 2 artigos e aviso, pelo teclado)
// Guarda em capturas/ e falha se houver erros na consola, 404, scroll horizontal ou falhas de teclado.
// Usa o Chromium do Playwright se existir; senão o Chrome instalado (ou CHROMIUM_PATH).
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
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
const withStates = process.argv.includes('--estados');
mkdirSync(DEST, { recursive: true });
const browser = await launch();
let problems = 0;

// Página nova (contexto limpo) que regista erros da consola e pedidos falhados
async function openPage(width, height, theme) {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme });
  const errors = [];
  // Recursos em falta aparecem com o URL (a mensagem da consola não o traz)
  page.on('response', (res) => res.status() >= 400 && errors.push(`${res.status()} ${res.url().replace(base, '')}`));
  page.on('console', (msg) => msg.type() === 'error' && !msg.text().startsWith('Failed to load resource') && errors.push(msg.text()));
  page.on('pageerror', (err) => errors.push(err.message));
  return { page, errors };
}

const report = (name, notes) => {
  problems += notes.length;
  console.log(`${notes.length ? '✗' : '✓'} ${name}${notes.length ? '\n    ' + notes.join('\n    ') : ''}`);
};

for (const route of routes.length || withStates ? routes : ['/']) {
  for (const [width, height] of SIZES) {
    for (const theme of THEMES) {
      const { page, errors } = await openPage(width, height, theme);
      const response = await page.goto(base + route, { waitUntil: 'networkidle' });
      // Numa rota que não existe, o 404 do próprio documento é o esperado (página 404)
      const missing = response?.status() === 404;
      if (missing) errors.splice(errors.indexOf(`404 ${route}`), 1);
      await page.evaluate(() => document.fonts.ready);
      // Percorre a página para os blocos entrarem (components/Reveal.tsx) e volta ao topo
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
          window.scrollTo(0, y);
          await new Promise((ok) => setTimeout(ok, 80));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200); // fim das animações de entrada
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const [path, query] = route.split('?'); // /?apresentacao=1 → inicio-apresentacao-1
      const slug = `${path === '/' ? 'inicio' : path.slice(1).replaceAll('/', '_')}${query ? `-${query.replace(/[=&]/g, '-')}` : ''}`;
      const name = `${slug}-${width}x${height}-${theme === 'light' ? 'claro' : 'escuro'}.png`;
      await page.screenshot({ path: join(DEST, name), fullPage: true });
      report(`${name}${missing ? ' (página 404)' : ''}`, [...errors.map((e) => `erro: ${e}`), ...(overflow > 0 ? [`scroll horizontal de ${overflow}px`] : [])]);
      await page.close();
    }
  }
}

// ---------- Estados da loja, conduzidos pelo teclado ----------
if (withStates) {
  const { products, shop } = await import(pathToFileURL(resolve('src/data/shifted.ts')).href);
  const focusInDialog = (page) => page.evaluate(() => !!document.activeElement?.closest('dialog[open]'));
  const activeName = (page) => page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent?.trim());

  for (const [width, height] of SIZES) {
    for (const theme of THEMES) {
      const suffix = `${width}x${height}-${theme === 'light' ? 'claro' : 'escuro'}`;
      const top = { x: 0, y: 0, width, height: width < 800 ? 1250 : height }; // topo da página de produto
      const { page, errors } = await openPage(width, height, theme);
      const notes = [];

      // 1. As cores de cada modelo: Tab entra na cor escolhida, a seta para a direita muda de cor
      for (const product of products) {
        await page.goto(`${base}/telemoveis/${product.id}`, { waitUntil: 'networkidle' });
        for (const [index, color] of product.colors.entries()) {
          if (index === 0) await page.getByRole('radio', { name: color.name }).focus();
          else await page.keyboard.press('ArrowRight');
          if ((await activeName(page)) !== color.name) notes.push(`${product.id}: a seta não levou o foco a ${color.name}`);
          if (!(await page.getByRole('radiogroup', { name: `Cor: ${color.name}` }).count())) notes.push(`${product.id}: o grupo não se chama "Cor: ${color.name}"`);
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.waitForTimeout(500);
          await page.screenshot({ path: join(DEST, `estado-cor-${product.id}-${color.id}-${suffix}.png`), clip: top, fullPage: true });
        }
      }

      // 2. Carrinho com 2 artigos: a 1.ª cor do último modelo e a 2.ª cor do primeiro
      for (const [product, colorIndex] of [[products[products.length - 1], 0], [products[0], 1]]) {
        await page.goto(`${base}/telemoveis/${product.id}`, { waitUntil: 'networkidle' });
        await page.getByRole('radio', { name: product.colors[0].name }).focus();
        for (let i = 0; i < colorIndex; i++) await page.keyboard.press('ArrowRight');
        await page.getByRole('button', { name: 'Adicionar ao carrinho' }).first().focus();
        await page.keyboard.press('Enter');
        const status = await page.getByRole('status').first().textContent();
        if (!status?.includes(product.colors[colorIndex].name)) notes.push(`${product.id}: sem confirmação ao adicionar (${status})`);
      }
      const cartButton = page.getByRole('button', { name: 'Carrinho, 2 artigos' });
      if (!(await cartButton.count())) notes.push('o ícone do carrinho não diz "Carrinho, 2 artigos"');
      await page.getByRole('button', { name: /^Carrinho/ }).focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(600);
      if (!(await focusInDialog(page))) notes.push('carrinho: o foco não entrou no diálogo');
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press(i % 3 ? 'Tab' : 'Shift+Tab');
        if (!(await focusInDialog(page))) { notes.push('carrinho: o Tab saiu do diálogo'); break; }
      }
      await page.screenshot({ path: join(DEST, `estado-carrinho-${suffix}.png`) });

      // 3. Aviso de "Finalizar compra": texto exato, Esc fecha e o foco volta ao botão
      await page.getByRole('button', { name: 'Finalizar compra' }).focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(400);
      const notice = await page.getByRole('dialog', { name: /Loja de demonstração/ }).innerText();
      if (!notice.replace(/\s+/g, ' ').includes(shop.notice)) notes.push('aviso: o texto não é o do requisito 2');
      if (!(await focusInDialog(page))) notes.push('aviso: o foco não entrou no diálogo');
      await page.screenshot({ path: join(DEST, `estado-aviso-${suffix}.png`) });
      await page.keyboard.press('Escape');
      if ((await activeName(page)) !== 'Finalizar compra') notes.push('aviso: depois do Esc o foco não voltou a "Finalizar compra"');
      await page.keyboard.press('Escape');
      if (!(await page.evaluate(() => document.activeElement?.getAttribute('aria-haspopup') === 'dialog'))) notes.push('carrinho: depois do Esc o foco não voltou ao ícone');

      report(`estados-${suffix}`, [...notes, ...errors.map((e) => `erro: ${e}`)]);
      await page.close();
    }
  }
}

await browser.close();
server.close();
console.log(problems ? `\n${problems} problema(s) encontrados.` : `\nCapturas em ${DEST}, sem erros.`);
process.exit(problems ? 1 : 0);
