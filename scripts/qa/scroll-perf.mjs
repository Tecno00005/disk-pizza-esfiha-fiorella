// Mede a fluidez da rolagem num Chrome real (headless).
// Uso: node scripts/qa/scroll-perf.mjs [url]   (sem url: serve dist/ localmente)
// Rola a página inteira com a roda do mouse e coleta: duração dos quadros (rAF),
// quadros longos (Long Animation Frames), layout shifts e métricas do Chrome
// (layouts, recálculos de estilo, tempo de script) durante a rolagem.
import { launch } from './browser.mjs';
import { startServer } from './server.mjs';

const arg = process.argv[2];
const local = arg ? null : await startServer(4181);
const url = arg ?? local.url;

const SCENARIOS = [
  { name: 'celular 390x844 toque (CPU 4x)', viewport: { width: 390, height: 844 }, dpr: 3, cpu: 4, touch: true },
  { name: 'desktop 1366x768 roda do mouse', viewport: { width: 1366, height: 768 }, dpr: 1, cpu: 1, touch: false },
].filter((s) => !process.env.QA_ONLY || s.name.startsWith(process.env.QA_ONLY));

const browser = await launch();
const results = [];
for (const s of SCENARIOS) {
  const ctx = await browser.newContext({ viewport: s.viewport, deviceScaleFactor: s.dpr, isMobile: s.touch, hasTouch: s.touch });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Performance.enable');
  await page.goto(url, { waitUntil: 'networkidle' });
  if (process.env.QA_CSS) await page.addStyleTag({ content: process.env.QA_CSS });
  // Pré-carrega as imagens preguiçosas para medir só a rolagem (não a rede).
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  if (s.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: s.cpu });

  await page.evaluate(() => {
    const w = window;
    w.__frames = [];
    w.__loaf = [];
    w.__cls = 0;
    let last = performance.now();
    const tick = (t) => {
      w.__frames.push(t - last);
      last = t;
      if (!w.__stop) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    try {
      new PerformanceObserver((l) => l.getEntries().forEach((e) => w.__loaf.push(e.duration))).observe({ type: 'long-animation-frame' });
    } catch {}
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (w.__cls += e.hadRecentInput ? 0 : e.value))).observe({ type: 'layout-shift' });
  });

  const metric = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  const before = await metric();
  const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const t0 = Date.now();
  // Gestos reais de rolagem (toque no celular, roda no desktop), descendo a página inteira e subindo de volta.
  const gesture = (yDistance) =>
    cdp.send('Input.synthesizeScrollGesture', {
      x: Math.round(s.viewport.width / 2),
      y: Math.round(s.viewport.height * (yDistance < 0 ? 0.75 : 0.25)),
      yDistance,
      speed: 1600,
      gestureSourceType: s.touch ? 'touch' : 'mouse',
    });
  for (let done = 0; done < height; done += 700) await gesture(-700);
  for (let done = 0; done < height; done += 1400) await gesture(1400);
  const elapsed = Date.now() - t0;
  await page.waitForTimeout(400);
  const after = await metric();
  const data = await page.evaluate(() => {
    window.__stop = true;
    return { frames: window.__frames.slice(2), loaf: window.__loaf, cls: window.__cls };
  });
  if (s.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });

  const f = [...data.frames].sort((a, b) => a - b);
  const q = (p) => Math.round(f[Math.min(f.length - 1, Math.floor(f.length * p))] * 10) / 10;
  const d = (k) => Math.round((after[k] - before[k]) * 1000 * 10) / 10;
  results.push({
    cenário: s.name,
    'quadros': f.length,
    'mediana ms': q(0.5),
    'p95 ms': q(0.95),
    'pior ms': Math.round(f[f.length - 1]),
    'quadros >33ms': f.filter((x) => x > 33.4).length,
    'LoAF (>50ms)': data.loaf.length,
    layouts: after.LayoutCount - before.LayoutCount,
    'layout ms': d('LayoutDuration'),
    'estilo ms': d('RecalcStyleDuration'),
    'script ms': d('ScriptDuration'),
    'tarefas ms': d('TaskDuration'),
    CLS: Math.round(data.cls * 1000) / 1000,
    'tempo total ms': elapsed,
  });
  await ctx.close();
}
await browser.close();
local?.server.close();
console.log(`\nRolagem medida em: ${url}`);
console.table(results);
