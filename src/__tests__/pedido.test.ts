import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { store } from '../config/store';
import { getProduct } from '../data/catalog';
import type { Selections } from '../data/types';
import { cartReducer, loadCart, saveCart, STORAGE_KEY } from '../services/cart';
import { buildWhatsAppMessage, computeTotals, createOrder, describeItem, type CartItem } from '../services/order';
import { getStoreStatus, ordersAllowed } from '../utils/hours';
import { formatMoney } from '../utils/money';
import { fromPrice, unitPrice, validateSelections } from '../utils/pricing';

/** Seleção por nome de opção (falha se a opção não existir). */
function sel(productId: string, names: Record<string, number> | string[]): Selections {
  const p = getProduct(productId)!;
  const g = p.groups[0];
  const entries = Array.isArray(names) ? names.map((n) => [n, 1] as const) : Object.entries(names);
  return {
    [g.id]: Object.fromEntries(
      entries.map(([name, q]) => {
        const o = g.options.find((x) => x.name === name);
        if (!o) throw new Error(`Opção não encontrada em ${p.name}: ${name}`);
        return [o.id, q];
      }),
    ),
  };
}
const price = (productId: string, names: Record<string, number> | string[]) => unitPrice(getProduct(productId)!, sel(productId, names));

const MEDIA = '5387548';
const GRANDE = '5387550';
const M2S = '5387549';
const G2S = '5387551';
const G3S = '5387554';
const ESF_SALG = '5387560';
const ESF_DOCE = '5387583';

describe('Preços de pizzas (1 sabor)', () => {
  it('usa o preço do sabor', () => {
    expect(price(MEDIA, ['Frango'])).toBe(4200);
    expect(price(GRANDE, ['Queijo'])).toBe(6200);
    expect(price(GRANDE, ['Fratelo (Da Casa)'])).toBe(8600);
  });
  it('exige exatamente 1 sabor', () => {
    expect(validateSelections(getProduct(MEDIA)!, {})).toHaveLength(1);
  });
});

describe('Preços de pizzas de 2 sabores', () => {
  it('cobra pelo sabor mais caro', () => {
    expect(price(M2S, ['1/2 Peruana', '1/2 Queijo'])).toBe(5200);
    expect(price(G2S, ['1/2 Frango', '1/2 Queijo'])).toBe(6200);
  });
  it('Fratelo agora existe na Grande 2 Sabores, pelo mesmo critério das outras metades', () => {
    const g = getProduct(G2S)!.groups[0];
    const fratelo = g.options.find((o) => o.name === '1/2 Fratelo (Da Casa)')!;
    expect(fratelo).toBeDefined();
    expect(fratelo.price).toBe(4300); // R$ 86,00 ÷ 2
    expect(fratelo.description).toBe('Mussarela, mignon em cubos acebolado, cheddar e molho barbecue.');
    expect(fratelo.adjustment).toMatch(/Fratelo/);
    expect(price(G2S, ['1/2 Fratelo (Da Casa)', '1/2 Queijo'])).toBe(8600);
  });
  it('1/2 Banana (R$ 0,00 no cadastro original) continua rastreável e nunca deixa a pizza de graça', () => {
    const banana = getProduct(M2S)!.groups[0].options.find((o) => o.id === '9807445')!;
    expect(banana.name).toBe('1/2 Banana');
    expect(banana.price).toBe(0);
    // Sempre acompanha outro sabor (mín. 2) e a regra cobra o mais caro:
    expect(price(M2S, ['1/2 Banana', '1/2 Presunto'])).toBe(3800);
    expect(validateSelections(getProduct(M2S)!, sel(M2S, ['1/2 Banana']))).toHaveLength(1);
  });
  it('Banana Nevada padronizada com a fração, mesmo preço', () => {
    expect(price(M2S, ['1/2 Banana Nevada', '1/2 Queijo'])).toBe(5600); // 2 × R$ 28,00 (preço original)
    expect(price(G2S, ['1/2 Banana Nevada', '1/2 Queijo'])).toBe(6600);
  });
});

describe('Preços de pizzas de 3 sabores', () => {
  it('sem centavos quebrados: R$ 62,00 e R$ 58,00 (antes R$ 62,01 e R$ 57,99)', () => {
    expect(price(G3S, ['1/3 Queijo', '1/3 Atum', '1/3 Calabresa'])).toBe(6200);
    expect(price(G3S, ['1/3 Frango', '1/3 Presunto', '1/3 Romana'])).toBe(5800);
  });
  it('Fratelo na Grande 3 Sabores: terço de R$ 28,67 e pizza completa de R$ 86,00', () => {
    const fratelo = getProduct(G3S)!.groups[0].options.find((o) => o.name === '1/3 Fratelo (Da Casa)')!;
    expect(fratelo.price).toBe(2867);
    expect(price(G3S, ['1/3 Fratelo (Da Casa)', '1/3 Queijo', '1/3 Frango'])).toBe(8600);
  });
  it('fração com preço próprio (não é divisão da Grande) mantém a regra original', () => {
    // 1/3 Siciliana = R$ 24,00, mas a Grande Siciliana custa R$ 68,00 (68 ÷ 3 = 22,67): segue 3 × 24,00
    expect(price(G3S, ['1/3 Siciliana', '1/3 Queijo', '1/3 Frango'])).toBe(7200);
  });
  it('Banana Nevada padronizada como 1/3', () => {
    expect(getProduct(G3S)!.groups[0].options.some((o) => o.name === '1/3 Banana Nevada')).toBe(true);
  });
  it('preço "a partir de" coerente com o menor pedido possível', () => {
    expect(fromPrice(getProduct(G3S)!)).toBe(5800);
    expect(fromPrice(getProduct(G2S)!)).toBe(5800);
    expect(fromPrice(getProduct(M2S)!)).toBe(3800);
  });
});

describe('Quantidades de esfihas', () => {
  it('soma preço × quantidade', () => {
    expect(price(ESF_SALG, { 'Frango e Catupiry': 3, Mussarela: 2 })).toBe(5 * 550);
    expect(price(ESF_DOCE, { 'Banana Nevada': 2 })).toBe(1200);
  });
  it('mínimo de 1 e máximo de 50 por pedido', () => {
    const p = getProduct(ESF_SALG)!;
    expect(validateSelections(p, {})[0].message).toBe('Escolha pelo menos 1 esfiha.');
    expect(validateSelections(p, sel(ESF_SALG, { Mussarela: 50 }))).toHaveLength(0);
    expect(validateSelections(p, sel(ESF_SALG, { Mussarela: 51 }))[0].message).toMatch(/Máximo de 50/);
  });
});

describe('Taxa de entrega e totais', () => {
  const items: CartItem[] = [
    { key: '1', productId: G2S, quantity: 2, selections: sel(G2S, ['1/2 Frango', '1/2 Queijo']), note: '' },
    { key: '2', productId: ESF_SALG, quantity: 1, selections: sel(ESF_SALG, { Mussarela: 4 }), note: 'bem assadas' },
    { key: '3', productId: '5387606', quantity: 3, selections: {}, note: '' },
  ];
  const drink = getProduct('5387606')!;

  it('taxa fixa de R$ 7,00, sem taxa com carrinho vazio', () => {
    expect(computeTotals(items, { method: 'delivery', neighborhood: 'Centro' }).deliveryFee).toBe(700);
    expect(computeTotals([], { method: 'delivery', neighborhood: 'Centro' })).toMatchObject({ subtotal: 0, deliveryFee: 0, total: 0 });
  });

  it('subtotal, total e contagem de itens', () => {
    const t = computeTotals(items, { method: 'delivery', neighborhood: '' });
    const subtotal = 2 * 6200 + 4 * 550 + 3 * drink.basePrice;
    expect(t).toMatchObject({ subtotal, deliveryFee: 700, total: subtotal + 700, itemCount: 6 });
  });

  it('modal, carrinho, checkout e mensagem mostram exatamente os mesmos valores', () => {
    const t = computeTotals(items, { method: 'delivery', neighborhood: '' });
    const lines = items.map((i) => describeItem(i)!);
    // modal = unitPrice × quantidade; carrinho/checkout = describeItem; total = computeTotals
    items.forEach((i, n) => {
      expect(lines[n].unitPrice).toBe(unitPrice(getProduct(i.productId)!, i.selections));
      expect(lines[n].total).toBe(lines[n].unitPrice * i.quantity);
    });
    expect(lines.reduce((s, l) => s + l.total, 0)).toBe(t.subtotal);
    const order = createOrder(
      items,
      { name: 'Teste', phone: '(42) 99999-9999' },
      { method: 'delivery', zipcode: '', street: 'Rua A', number: '1', neighborhood: 'Centro', complement: '', reference: '', courierNote: '' },
      { method: 'pix', needsChange: false, changeFor: null },
    );
    const msg = buildWhatsAppMessage(order);
    expect(msg).toContain(`Itens: ${formatMoney(t.subtotal)}`);
    expect(msg).toContain(`Entrega: ${formatMoney(700)}`);
    expect(msg).toContain(`TOTAL: ${formatMoney(t.total)}`);
    expect(msg).toContain(`2x Pizza Grande - 2 Sabores — ${formatMoney(12400)} (${formatMoney(6200)} cada)`);
    expect(msg).toContain('   Obs.: bem assadas');
  });
});

describe('Persistência do carrinho', () => {
  const memory = () => {
    const data = new Map<string, string>();
    return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), data };
  };
  const pizza: CartItem = { key: 'p', productId: M2S, quantity: 1, selections: sel(M2S, ['1/2 Peruana', '1/2 Queijo']), note: 'sem cebola' };

  it('salva e recarrega o mesmo carrinho', () => {
    const s = memory();
    saveCart([pizza], s);
    expect(s.data.has(STORAGE_KEY)).toBe(true);
    expect(loadCart(s)).toEqual([pizza]);
  });

  it('descarta itens inexistentes ou incompletos e corrige quantidades', () => {
    const s = memory();
    s.setItem(
      STORAGE_KEY,
      JSON.stringify([
        pizza,
        { key: 'x', productId: '999', quantity: 1, selections: {}, note: '' },
        { key: 'y', productId: M2S, quantity: 1, selections: sel(M2S, ['1/2 Queijo']), note: '' },
        { ...pizza, key: 'z', quantity: 500 },
      ]),
    );
    const loaded = loadCart(s);
    expect(loaded.map((i) => i.key)).toEqual(['p', 'z']);
    expect(loaded[1].quantity).toBe(99);
  });

  it('JSON corrompido ou armazenamento indisponível não quebram o site', () => {
    const s = memory();
    s.setItem(STORAGE_KEY, '{quebrado');
    expect(loadCart(s)).toEqual([]);
    expect(loadCart(null)).toEqual([]);
    expect(() =>
      saveCart([pizza], {
        getItem: () => null,
        setItem: () => {
          throw new Error('QuotaExceeded');
        },
      }),
    ).not.toThrow();
  });

  it('adicionar o mesmo item soma quantidade; quantidade 0 remove', () => {
    let state = cartReducer([], { type: 'add', item: pizza });
    state = cartReducer(state, { type: 'add', item: { ...pizza, key: 'outro' } });
    expect(state).toHaveLength(1);
    expect(state[0].quantity).toBe(2);
    state = cartReducer(state, { type: 'add', item: { ...pizza, key: 'nota', note: 'outra obs' } });
    expect(state).toHaveLength(2);
    state = cartReducer(state, { type: 'qty', key: 'p', quantity: 0 });
    expect(state.map((i) => i.key)).toEqual(['nota']);
    expect(cartReducer(state, { type: 'clear' })).toEqual([]);
  });
});

describe('Dados comerciais', () => {
  it('conferem com o cadastro original e as decisões documentadas', () => {
    expect(store.whatsapp).toBe('5542999711898');
    expect(store.whatsappDisplay).toBe('(42) 99971-1898');
    expect(store.phone).toBe('5542991657562'); // telefone cadastrado (não recebe pedidos)
    expect(store.delivery.fixedFee).toBe(700);
    expect(store.delivery.neighborhoods).toEqual([]);
    expect(store.delivery.city).toBe('Imbituva');
    expect(store.estimatedDeliveryMinutes).toEqual({ min: 40, max: 60 });
    expect(store.minimumOrder).toBe(0);
    expect(store.pickupEnabled).toBe(false);
    expect(store.paymentMethods.map((m) => m.id)).toEqual(['dinheiro', 'pix', 'debito', 'credito']);
    expect(store.pix).toMatchObject({ key: '19073381000167', keyType: 'CNPJ', receiverName: 'Luiz Odirlei de Oliveira' });
  });

  it('horários: fechado dom/seg; 18:30–23:00 de terça a sexta; sábado 18:00–23:00', () => {
    const hours = Object.fromEntries(store.openingHours.map((h) => [h.day, h.shifts.map((s) => `${s.open}-${s.close}`).join(',')]));
    expect(hours).toEqual({ 0: '', 1: '', 2: '18:30-23:00', 3: '18:30-23:00', 4: '18:30-23:00', 5: '18:30-23:00', 6: '18:00-23:00' });
  });

  it('dados estruturados (Schema.org) do index.html batem com a configuração', () => {
    const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const fromLd: Record<string, string> = {};
    for (const spec of ld.openingHoursSpecification) {
      for (const d of [spec.dayOfWeek].flat()) fromLd[d] = `${spec.opens}-${spec.closes}`;
    }
    for (const h of store.openingHours) {
      const expected = h.shifts.map((s) => `${s.open}-${s.close}`).join(',');
      expect(fromLd[days[h.day]] ?? '', days[h.day]).toBe(expected);
    }
    expect(ld.telephone.replace(/\D/g, '')).toBe(store.whatsapp);
    expect(ld.address.streetAddress).toBe(store.address.street);
    expect(html).toContain(`<link rel="canonical" href="${store.siteUrl}" />`);
  });
});

describe('Bloqueio de pedidos fora do horário', () => {
  it('está ativo, como na plataforma original', () => {
    expect(store.blockOrdersWhenClosed).toBe(true);
  });
  it('libera no horário e bloqueia fora dele', () => {
    expect(ordersAllowed(new Date('2026-12-12T22:00:00Z'))).toBe(true); // sáb 19:00 SP
    expect(ordersAllowed(new Date('2026-12-13T22:00:00Z'))).toBe(false); // dom 19:00 SP
    expect(ordersAllowed(new Date('2026-12-10T15:00:00Z'))).toBe(false); // qui 12:00 SP
    expect(getStoreStatus(new Date('2026-12-10T15:00:00Z')).label).toBe('Fechado · abre hoje às 18:30');
  });
});
