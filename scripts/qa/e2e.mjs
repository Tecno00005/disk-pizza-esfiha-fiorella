// Teste de ponta a ponta num Chrome real + capturas de tela nas resoluções combinadas.
// Uso: npm run build && node scripts/qa/e2e.mjs [url]     (sem url: serve dist/ localmente)
// Saída: qa/screenshots/<largura>x<altura>/*.png e um resumo no terminal. Falha (exit 1) se algo der errado.
import { mkdir } from 'node:fs/promises';
import { launch } from './browser.mjs';
import { startServer } from './server.mjs';

const arg = process.argv[2];
const local = arg ? null : await startServer(4185);
const url = arg ?? local.url;
const OUT = new URL('../../qa/screenshots/', import.meta.url);

const SIZES = [
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1366, 768],
  [1920, 1080],
];
// Sábado, 19:30 em São Paulo (loja aberta) — e domingo 19:30 (fechada) para o teste de bloqueio.
const OPEN_TIME = new Date('2026-12-12T22:30:00Z');
const CLOSED_TIME = new Date('2026-12-13T22:30:00Z');

const failures = [];
const check = (cond, msg) => {
  if (!cond) failures.push(msg);
  return cond;
};

const browser = await launch();

async function newPage(width, height, time = OPEN_TIME) {
  const mobile = width < 768;
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
  });
  ctx.setDefaultTimeout(8000);
  const page = await ctx.newPage();
  // Desloca só o relógio de Date (horário da loja), sem congelar animações/timers como o clock.install.
  await page.addInitScript((target) => {
    const Real = Date;
    const offset = target - Real.now();
    class ShiftedDate extends Real {
      constructor(...args) {
        if (args.length) super(...args);
        else super(Real.now() + offset);
      }
      static now() {
        return Real.now() + offset;
      }
    }
    globalThis.Date = ShiftedDate;
  }, time.getTime());
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (u) => {
      window.__opened.push(String(u));
      return { opener: null };
    };
  });
  await page.goto(url, { waitUntil: 'networkidle' });
  return { ctx, page, errors };
}

/** Elementos visíveis que ultrapassam a largura da tela (causa de rolagem horizontal). */
const overflow = (page) =>
  page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const out = [];
    if (document.documentElement.scrollWidth > w) out.push(`documento ${document.documentElement.scrollWidth}px > ${w}px`);
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      // ignora o que está dentro de áreas com rolagem horizontal própria ou recortadas
      let p = el.parentElement;
      let clipped = false;
      while (p && p !== document.body) {
        const cs = getComputedStyle(p);
        if (cs.overflowX !== 'visible') {
          clipped = true;
          break;
        }
        p = p.parentElement;
      }
      if (!clipped && (r.right > w + 1 || r.left < -1)) out.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} (${Math.round(r.left)}→${Math.round(r.right)})`);
    }
    return out.slice(0, 5);
  });

async function shot(page, dir, name) {
  await page.waitForTimeout(450);
  await page.screenshot({ path: new URL(`${dir}/${name}.png`, OUT).pathname.replace(/^\/([A-Z]:)/, '$1') });
}

const dialog = (page) => page.locator('[role="dialog"]').last();
// Clica no botão de carrinho que estiver visível (cabeçalho, barra do celular ou botão flutuante do desktop).
const openCart = async (page) => {
  await page.waitForTimeout(450); // espera o cabeçalho terminar de aparecer/sumir
  await page.getByRole('button', { name: /Abrir carrinho/ }).filter({ visible: true }).first().click();
};

async function openProduct(page, name) {
  await page.locator('#cardapio-lista').getByRole('button', { name: new RegExp(`^${name}`) }).first().click();
  await dialog(page).waitFor();
  await page.waitForTimeout(350);
}

for (const [w, h] of SIZES) {
  const dir = `${w}x${h}`;
  await mkdir(new URL(`${dir}/`, OUT), { recursive: true });
  const { ctx, page, errors } = await newPage(w, h);
  const tag = `[${dir}]`;
  let step = 'início';
  try {

  await shot(page, dir, '01-inicio');
  check((await overflow(page)).length === 0, `${tag} overflow no início: ${await overflow(page)}`);

  // Cardápio + barra fixa
  step = 'cardápio';
  await page.locator('#cardapio').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 380));
  await shot(page, dir, '02-cardapio');

  // Busca
  step = 'busca';
  await page.getByLabel('Buscar no cardápio').fill('calabresa');
  await page.waitForTimeout(300);
  check((await page.locator('#cardapio-lista article').count()) > 0, `${tag} busca por "calabresa" sem resultados`);
  await shot(page, dir, '03-busca');
  await page.getByLabel('Limpar busca').click();

  // Pizza meio a meio: validação, preço e adição
  step = 'pizza 2 sabores';
  await openProduct(page, 'Pizza Grande - 2 Sabores');
  const d = dialog(page);
  await d.getByRole('button', { name: /Adicionar/ }).click();
  check(await d.getByText(/Faltam 2 sabores|Escolha/).first().isVisible(), `${tag} validação de sabores não apareceu`);
  await d.getByRole('checkbox', { name: /^1\/2 Fratelo/ }).click();
  await d.getByRole('checkbox', { name: /^1\/2 Queijo/ }).first().click();
  await shot(page, dir, '04-pizza-2-sabores');
  const addLabel = await d.getByRole('button', { name: /Adicionar/ }).textContent();
  check(addLabel.includes('R$ 86,00'), `${tag} Grande 2 sabores Fratelo+Queijo deveria custar R$ 86,00 (botão: ${addLabel})`);
  await d.getByRole('button', { name: /Adicionar/ }).click();
  await page.waitForTimeout(400);

  // Pizza 3 sabores: sem centavos quebrados
  step = 'pizza 3 sabores';
  await openProduct(page, 'Pizza Grande - 3 Sabores');
  for (const n of ['1/3 Queijo', '1/3 Atum', '1/3 Calabresa']) await dialog(page).getByRole('checkbox', { name: new RegExp(`^${n}`) }).first().click();
  const add3 = await dialog(page).getByRole('button', { name: /Adicionar/ }).textContent();
  check(add3.includes('R$ 62,00'), `${tag} 3 sabores deveria custar R$ 62,00 (botão: ${add3})`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // Esfihas com quantidade
  step = 'esfihas';
  await openProduct(page, 'Esfihas Doces');
  const inc = dialog(page).getByRole('button', { name: /^Aumentar/ });
  for (let i = 0; i < 3; i++) await inc.nth(0).click();
  await inc.nth(1).click();
  await shot(page, dir, '05-esfihas');
  await dialog(page).getByRole('button', { name: /Adicionar/ }).click();
  await page.waitForTimeout(400);

  // Bebida (adição rápida)
  step = 'bebida';
  await page.locator('#cardapio-lista').getByRole('button', { name: /^Adicionar / }).first().click();
  await page.waitForTimeout(300);

  // Carrinho: alterar quantidade e excluir
  step = 'carrinho';
  await openCart(page);
  const cart = dialog(page);
  await cart.waitFor();
  await page.waitForTimeout(400);
  await shot(page, dir, '06-carrinho');
  const cartText = await cart.innerText();
  check(/Taxa de entrega\s*R\$ 7,00/.test(cartText), `${tag} taxa de entrega não aparece no carrinho`);
  await cart.getByRole('button', { name: /^Aumentar/ }).first().click();
  await page.waitForTimeout(200);
  const lines = await cart.getByRole('button', { name: /^Remover / }).count();
  await cart.getByRole('button', { name: /^Remover / }).last().click();
  await page.waitForTimeout(400);
  check((await cart.getByRole('button', { name: /^Remover / }).count()) === lines - 1, `${tag} remover item do carrinho falhou`);
  const totalCart = (await cart.innerText()).match(/Total\s*(R\$ [\d.,]+)/)?.[1];

  // Persistência: recarrega e confere o carrinho
  step = 'persistência';
  await page.reload({ waitUntil: 'networkidle' });
  const badge = await page.getByRole('button', { name: /Abrir carrinho/ }).first().getAttribute('aria-label');
  check(/Abrir carrinho, [1-9]/.test(badge ?? ''), `${tag} carrinho não persistiu após recarregar (${badge})`);
  await openCart(page);
  await dialog(page).waitFor();
  await page.waitForTimeout(300);
  check((await dialog(page).innerText()).includes(totalCart ?? '—'), `${tag} total mudou após recarregar (${totalCart})`);

  // Checkout
  step = 'checkout dados';
  await dialog(page).getByRole('button', { name: 'Finalizar pedido' }).click();
  await page.waitForTimeout(500);
  const co = dialog(page);
  await co.getByRole('button', { name: /^Continuar/ }).click();
  check((await co.locator('[aria-invalid="true"]').count()) >= 2, `${tag} validação de nome/telefone não apareceu`);
  await shot(page, dir, '07-checkout-dados');
  await page.locator('#c-name').fill('Maria da Conceição');
  await page.locator('#c-phone').fill('42999200205');
  await co.getByRole('button', { name: /^Continuar/ }).click();
  await page.waitForTimeout(400);
  await co.getByRole('button', { name: /^Continuar/ }).click();
  check((await co.locator('[aria-invalid="true"]').count()) >= 3, `${tag} validação de endereço não apareceu`);
  step = 'checkout entrega';
  await co.getByPlaceholder('Nome da rua').fill('Rua São José');
  await co.getByPlaceholder('151').fill('151');
  await co.getByPlaceholder('Centro').fill('Coração de Jesus');
  await co.getByPlaceholder('Próximo a…').fill('Padaria Açúcar & Maçã');
  await shot(page, dir, '08-checkout-entrega');
  await co.getByRole('button', { name: /^Continuar/ }).click();
  await page.waitForTimeout(400);
  await co.getByRole('button', { name: /^Continuar/ }).click();
  check((await co.locator('[aria-invalid="true"]').count()) >= 1 || (await co.getByText(/forma de pagamento/i).count()) > 0, `${tag} validação de pagamento não apareceu`);
  step = 'checkout pagamento';
  await co.getByRole('radio', { name: /Dinheiro/ }).click();
  await page.waitForTimeout(200);
  await shot(page, dir, '09-checkout-pagamento');
  await co.getByRole('button', { name: /^Continuar/ }).click();
  await page.waitForTimeout(400);
  step = 'revisão/envio';
  await shot(page, dir, '10-checkout-revisao');
  const confirm = co.getByRole('button', { name: /Confirmar pedido/ });
  const confirmText = (await confirm.getAttribute('aria-label')) ?? '';
  check(confirmText.includes(totalCart ?? '—'), `${tag} total do checkout (${confirmText}) difere do carrinho (${totalCart})`);
  await confirm.click();
  await page.waitForTimeout(600);
  const opened = await page.evaluate(() => window.__opened);
  if (check(opened.length === 1, `${tag} WhatsApp não foi aberto`)) {
    const u = new URL(opened[0]);
    const text = u.searchParams.get('text') ?? '';
    check(u.origin + u.pathname === 'https://api.whatsapp.com/send/', `${tag} link inesperado ${u.origin}${u.pathname}`);
    check(u.searchParams.get('phone') === '5542999711898', `${tag} telefone errado`);
    check(!text.includes(String.fromCharCode(0xfffd)), `${tag} mensagem contém U+FFFD`);
    for (const t of ['Maria da Conceição', 'Rua São José', 'Coração de Jesus', 'Açúcar & Maçã', '1/2 Fratelo (Da Casa)', 'Entrega: R$ 7,00', `TOTAL: ${totalCart}`, '🍕', 'Dinheiro'])
      check(text.includes(t), `${tag} mensagem sem "${t}"`);
  }
  await shot(page, dir, '11-pedido-pronto');
  check((await page.evaluate(() => localStorage.getItem('fiorella:cart:v1'))) === '[]', `${tag} carrinho não foi limpo após o envio`);

  // Rodapé
  step = 'rodapé';
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(400);
  await shot(page, dir, '12-rodape');
  const of = await overflow(page);
  check(of.length === 0, `${tag} overflow horizontal: ${of.join(' | ')}`);
  check(errors.length === 0, `${tag} erros no console/rede: ${errors.join(' | ')}`);
  } catch (e) {
    failures.push(`${tag} fluxo interrompido em "${step}": ${e.message.split('\n').slice(0, 2).join(' ')}`);
    await shot(page, dir, '99-erro').catch(() => {});
  }
  await ctx.close();
}

// Loja fechada: pode montar, mas não enviar; aviso aparece já no carrinho.
{
  const { ctx, page } = await newPage(390, 844, CLOSED_TIME);
  try {
  await page.locator('#cardapio-lista').getByRole('button', { name: /^Adicionar / }).first().click();
  await openCart(page);
  await dialog(page).waitFor();
  check(await dialog(page).getByText('Estamos fechados agora').isVisible(), '[fechado] aviso não aparece no carrinho');
  await shot(page, '390x844', '13-fechado-carrinho');
  await dialog(page).getByRole('button', { name: 'Finalizar pedido' }).click();
  await page.waitForTimeout(400);
  await page.locator('#c-name').fill('Teste Fechado');
  await page.locator('#c-phone').fill('42999200205');
  await dialog(page).getByRole('button', { name: /^Continuar/ }).click();
  await dialog(page).getByPlaceholder('Nome da rua').fill('Rua A');
  await dialog(page).getByPlaceholder('151').fill('1');
  await dialog(page).getByPlaceholder('Centro').fill('Centro');
  await dialog(page).getByRole('button', { name: /^Continuar/ }).click();
  await dialog(page).getByRole('radio', { name: /Pix/ }).click();
  await dialog(page).getByRole('button', { name: /^Continuar/ }).click();
  await page.waitForTimeout(400);
  const btn = dialog(page).getByRole('button', { name: /Envio liberado na abertura/ });
  check(await btn.isDisabled(), '[fechado] botão de envio deveria estar desativado');
  await shot(page, '390x844', '14-fechado-revisao');
  check((await page.evaluate(() => window.__opened.length)) === 0, '[fechado] WhatsApp foi aberto com a loja fechada');
  } catch (e) {
    failures.push(`[fechado] fluxo interrompido: ${e.message.split('\n')[0]}`);
  }
  await ctx.close();
}

await browser.close();
local?.server.close();
console.log(`\nE2E em ${url}`);
console.log(`Resoluções: ${SIZES.map((s) => s.join('x')).join(', ')} · capturas em qa/screenshots/`);
if (failures.length) {
  console.log(`\n✗ ${failures.length} falha(s):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('✓ Todos os fluxos passaram.');
