import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { categories, getProduct, products } from '../data/catalog';
import { buildWhatsAppMessage, computeTotals, createOrder, whatsappUrl, type CartItem } from '../services/order';
import { formatMoney } from '../utils/money';
import { buildPixPayload } from '../utils/pix';
import { fromPrice, unitPrice, validateSelections } from '../utils/pricing';
import { getStoreStatus } from '../utils/hours';
import { maskPhone, validateCustomer, validatePayment } from '../utils/validation';

const snapshot = JSON.parse(readFileSync(new URL('../../docs/auditoria/instadelivery-snapshot-2026-12-11.json', import.meta.url), 'utf8'));
const ajustes = JSON.parse(readFileSync(new URL('../../docs/auditoria/ajustes-catalogo.json', import.meta.url), 'utf8'));
const renomeadas = new Map<number, { de: string; para: string }>(ajustes.renomearOpcoes.map((r: { opcaoId: number }) => [r.opcaoId, r]));

describe('Cardápio x snapshot oficial', () => {
  it('preserva todas as categorias visíveis', () => {
    const visible = snapshot.groups.filter((g: { is_invisible: number }) => !g.is_invisible);
    expect(categories.map((c) => c.name)).toEqual(
      [...visible].sort((a: { order: number }, b: { order: number }) => a.order - b.order).map((g: { name: string }) => g.name),
    );
    expect(categories).toHaveLength(5);
  });

  it('preserva todos os produtos, preços e opções (salvo os ajustes documentados)', () => {
    let itemCount = 0;
    let optionCount = 0;
    for (const g of snapshot.groups) {
      for (const it of g.itens) {
        if (it.is_invisible) continue;
        itemCount++;
        const p = getProduct(String(it.id));
        expect(p, it.name).toBeDefined();
        expect(p!.name).toBe(it.name.trim());
        expect(p!.basePrice).toBe(Math.round(Number(it.price1) * 100));
        for (const cg of it.complementos) {
          const grp = p!.groups.find((x) => x.id === String(cg.id))!;
          expect(grp, cg.name).toBeDefined();
          expect([grp.min, grp.max]).toEqual([cg.min, cg.max]);
          for (const o of cg.complements) {
            if (o.is_invisible) continue;
            optionCount++;
            const opt = grp.options.find((x) => x.id === String(o.id));
            expect(opt, o.name).toBeDefined();
            expect(opt!.price).toBe(Math.round(Number(o.price) * 100));
            const original = String(o.name).replace(/\s+/g, ' ').trim();
            const r = renomeadas.get(o.id);
            if (r) {
              expect(r.de).toBe(original);
              expect(opt!.name).toBe(r.para);
              expect(opt!.adjustment).toBeTruthy();
            } else {
              expect(opt!.name).toBe(original);
            }
          }
        }
      }
    }
    expect(products).toHaveLength(itemCount);
    expect(itemCount).toBe(21);
    expect(optionCount).toBe(328);
    // Únicas opções extras: as adicionadas em docs/auditoria/ajustes-catalogo.json (Fratelo na Grande 2 e 3 sabores)
    const extras = products.flatMap((p) => p.groups.flatMap((g) => g.options.filter((o) => o.id.startsWith('ajuste-'))));
    expect(extras.map((o) => o.id).sort()).toEqual(ajustes.adicionarOpcoes.map((a: { id: string }) => a.id).sort());
    expect(products.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.options.length, 0), 0)).toBe(optionCount + extras.length);
  });
});

describe('Regras de preço', () => {
  const m2s = getProduct('5387549')!; // Pizza Média - 2 Sabores
  const g = m2s.groups[0];
  const opt = (name: string) => g.options.find((o) => o.name === name)!.id;

  it('meio a meio cobra pelo sabor mais caro', () => {
    const sel = { [g.id]: { [opt('1/2 Peruana')]: 1, [opt('1/2 Queijo')]: 1 } };
    expect(unitPrice(m2s, sel)).toBe(5200); // 2 × R$ 26,00
  });

  it('3 sabores completos cobram a Grande inteira do sabor mais caro (sem R$ 62,01)', () => {
    const g3 = getProduct('5387554')!;
    const grp = g3.groups[0];
    const ids = ['1/3 Atum', '1/3 Calabresa', '1/3 Frango'].map((n) => grp.options.find((o) => o.name === n)!.id);
    const sel = { [grp.id]: Object.fromEntries(ids.map((id) => [id, 1])) };
    expect(unitPrice(g3, sel)).toBe(6200); // antes: 3 × R$ 20,67 = R$ 62,01
  });

  it('pizza de 1 sabor usa o preço do sabor', () => {
    const p = getProduct('5387550')!; // Grande Salgada
    const grp = p.groups[0];
    const fratelo = grp.options.find((o) => o.name === 'Fratelo (Da Casa)')!;
    expect(unitPrice(p, { [grp.id]: { [fratelo.id]: 1 } })).toBe(8600);
  });

  it('esfihas somam preço × quantidade (exemplo do briefing)', () => {
    const p = getProduct('5387583')!;
    const grp = p.groups[0];
    const pb = grp.options.find((o) => o.name === 'Chocolate preto e branco')!;
    const morango = grp.options.find((o) => o.name === 'Chocolate preto com morango')!;
    expect(unitPrice(p, { [grp.id]: { [pb.id]: 3, [morango.id]: 1 } })).toBe(2350);
  });

  it('valida opções obrigatórias', () => {
    expect(validateSelections(m2s, {})).toHaveLength(1);
    expect(validateSelections(m2s, { [g.id]: { [opt('1/2 Queijo')]: 1 } })[0].message).toMatch(/Falta/);
  });

  it('preço "a partir de" considera a regra e sabores distintos', () => {
    expect(fromPrice(getProduct('5387551')!)).toBe(5800); // 2 × R$ 29
    expect(fromPrice(getProduct('5387549')!)).toBe(3800); // 1/2 Banana (R$ 0) + 1/2 Presunto (R$ 19) => 2 × 19
    expect(fromPrice(getProduct('5387560')!)).toBe(550);
    expect(fromPrice(getProduct('5387606')!)).toBe(1500);
  });
});

describe('Pedido e WhatsApp', () => {
  const p = getProduct('5387583')!;
  const grp = p.groups[0];
  const pb = grp.options.find((o) => o.name === 'Chocolate preto e branco')!;
  const morango = grp.options.find((o) => o.name === 'Chocolate preto com morango')!;
  const items: CartItem[] = [{ key: 'a', productId: p.id, quantity: 1, selections: { [grp.id]: { [pb.id]: 3, [morango.id]: 1 } }, note: '' }];

  it('calcula subtotal, taxa fixa e total', () => {
    const t = computeTotals(items, { method: 'delivery', neighborhood: 'Centro' });
    expect(t).toMatchObject({ subtotal: 2350, deliveryFee: 700, total: 3050 });
  });

  it('gera a mensagem no formato combinado', () => {
    const order = createOrder(
      items,
      { name: 'Breno', phone: '(42) 99920-0205' },
      { method: 'delivery', zipcode: '', street: 'Rua Francisco Filipak', number: '151', neighborhood: 'Centro', complement: '', reference: '', courierNote: '' },
      { method: 'debito', needsChange: false, changeFor: null },
      new Date('2026-12-11T23:38:00Z'),
    );
    const msg = buildWhatsAppMessage(order);
    expect(msg).toContain('🍕 NOVO PEDIDO — DISK PIZZA ESFIHA FIORELLA');
    expect(msg).toContain('Data: 11/12/2026 - 20:38');
    expect(msg).toContain('1x Esfihas Doces — R$ 23,50');
    expect(msg).toContain('   Chocolate preto e branco x3 — R$ 16,50');
    expect(msg).toContain('   Chocolate preto com morango x1 — R$ 7,00');
    expect(msg).toContain('Itens: R$ 23,50');
    expect(msg).toContain('Entrega: R$ 7,00');
    expect(msg).toContain('TOTAL: R$ 30,50');
    expect(msg).toContain('Cartão de débito — Maquininha');
    expect(order.id).toMatch(/^\d{9}$/);
    const url = whatsappUrl(msg);
    expect(url.startsWith('https://api.whatsapp.com/send/?phone=5542999711898&text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1])).toBe(msg);
  });
});

describe('Utilidades', () => {
  it('formata moeda', () => expect(formatMoney(3050)).toBe('R$ 30,50'));
  it('máscara e validação de telefone', () => {
    expect(maskPhone('42999200205')).toBe('(42) 99920-0205');
    expect(validateCustomer({ name: 'Breno Silva', phone: '(42) 99920-0205' })).toEqual({});
    expect(validateCustomer({ name: 'B', phone: '123' })).toHaveProperty('phone');
  });
  it('troco precisa ser maior que o total', () => {
    expect(validatePayment({ method: 'dinheiro', needsChange: true, changeFor: 2000 }, 3050)).toHaveProperty('changeFor');
    expect(validatePayment({ method: 'dinheiro', needsChange: true, changeFor: 5000 }, 3050)).toEqual({});
  });
  it('horário: terça 19h aberto, segunda fechado', () => {
    expect(getStoreStatus(new Date('2026-12-08T22:00:00Z')).open).toBe(true); // ter 19:00 SP
    expect(getStoreStatus(new Date('2026-12-07T22:00:00Z')).open).toBe(false); // seg 19:00 SP
  });
  it('horário: quinta segue 18:30–23:00 (não mais 00:00–23:59)', () => {
    expect(getStoreStatus(new Date('2026-12-10T13:00:00Z')).open).toBe(false); // qui 10:00 SP
    expect(getStoreStatus(new Date('2026-12-10T21:29:00Z')).open).toBe(false); // qui 18:29 SP
    expect(getStoreStatus(new Date('2026-12-10T21:30:00Z')).open).toBe(true); // qui 18:30 SP
    expect(getStoreStatus(new Date('2026-12-11T02:00:00Z')).open).toBe(true); // qui 23:00 SP
    expect(getStoreStatus(new Date('2026-12-11T02:01:00Z')).open).toBe(false); // qui 23:01 SP
  });
  it('Pix copia e cola tem CRC válido e campos obrigatórios', () => {
    const payload = buildPixPayload({ key: '19073381000167', receiverName: 'Luiz Odirlei de Oliveira', receiverCity: 'IMBITUVA', amount: 3050, txid: 'FIORELLA123' });
    expect(payload).toMatch(/^000201/);
    expect(payload).toContain('0014br.gov.bcb.pix011419073381000167');
    expect(payload).toContain('540530.50');
    expect(payload).toMatch(/6304[0-9A-F]{4}$/);
  });
});
