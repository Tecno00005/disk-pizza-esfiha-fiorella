import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getProduct } from '../data/catalog';
import { store } from '../config/store';
import { buildWhatsAppMessage, cleanMessageText, createOrder, whatsappChatUrl, whatsappUrl, type CartItem } from '../services/order';

const FFFD = String.fromCharCode(0xfffd); // U+FFFD (caractere de substituição)

/** Extrai e decodifica o parâmetro text exatamente como o WhatsApp faz. */
function decodeText(url: string): string {
  const u = new URL(url);
  // URLSearchParams decodifica "+" como espaço; o encodeURIComponent nunca gera "+", então o resultado é o mesmo.
  return u.searchParams.get('text') ?? '';
}

function pick(productId: string, names: Record<string, number>) {
  const p = getProduct(productId)!;
  const g = p.groups[0];
  const sel: Record<string, number> = {};
  for (const [name, qty] of Object.entries(names)) {
    const o = g.options.find((x) => x.name === name);
    if (!o) throw new Error(`Opção não encontrada: ${name}`);
    sel[o.id] = qty;
  }
  return { [g.id]: sel };
}

// Pedido real, com textos digitados pelo cliente cheios de acentos.
const items: CartItem[] = [
  {
    key: 'a',
    productId: '5387560', // Esfihas Salgadas
    quantity: 1,
    selections: pick('5387560', { 'Frango e Catupiry': 2, Mussarela: 2 }),
    note: 'observação: frango bem passado e queijo extra, por favor',
  },
  {
    key: 'b',
    productId: '5387583', // Esfihas Doces
    quantity: 1,
    selections: pick('5387583', { 'Banana Nevada': 1 }),
    note: 'pouco açúcar — é para o coração da vovó; maçã? não',
  },
];

const order = createOrder(
  items,
  { name: 'Maria da Conceição Gonçalves', phone: '(42) 99920-0205' },
  {
    method: 'delivery',
    zipcode: '84430-000',
    street: 'Rua São José',
    number: '151',
    neighborhood: 'Coração de Jesus',
    complement: 'Casa 2 – fundos',
    reference: 'Ao lado da padaria Açúcar & Maçã',
    courierNote: 'Observação: chamar no portão; cachorro é dócil 🐶',
  },
  { method: 'dinheiro', needsChange: true, changeFor: 4590 },
  new Date('2026-12-12T22:15:00Z'),
);
const message = buildWhatsAppMessage(order);
const url = whatsappUrl(message);

describe('WhatsApp: codificação UTF-8 da mensagem', () => {
  it('a mensagem contém todos os textos acentuados e o valor R$ 45,90', () => {
    for (const t of [
      'São José',
      'Coração de Jesus',
      'coração',
      'açúcar',
      'Açúcar & Maçã',
      'maçã',
      'frango',
      'queijo',
      'observação',
      'Observação',
      'Conceição Gonçalves',
      'Troco para: R$ 45,90',
      'Banana Nevada',
      'Número: 151',
      '🍕 NOVO PEDIDO — DISK PIZZA ESFIHA FIORELLA',
      '🐶',
    ]) {
      expect(message, t).toContain(t);
    }
  });

  it('o link usa api.whatsapp.com/send (o redirecionamento do wa.me corrompe emojis) e o número oficial', () => {
    const u = new URL(url);
    expect(u.origin + u.pathname).toBe('https://api.whatsapp.com/send/');
    expect(u.searchParams.get('phone')).toBe('5542999711898');
    expect(store.whatsapp).toBe('5542999711898');
    expect(url).not.toContain('wa.me');
  });

  it('o parâmetro text decodificado é idêntico à mensagem original, caractere por caractere', () => {
    const decoded = decodeText(url);
    expect(decoded).toBe(message);
    expect([...decoded]).toEqual([...message]);
    expect(decoded.length).toBe(message.length);
    // decodeURIComponent direto do trecho também precisa bater (sem dupla codificação)
    expect(decodeURIComponent(url.split('&text=')[1])).toBe(message);
    expect(url).not.toMatch(/%25[0-9A-F]{2}/i); // nada codificado duas vezes
  });

  it('não existe U+FFFD na mensagem, no link nem no texto decodificado', () => {
    expect(message).not.toContain(FFFD);
    expect(decodeText(url)).not.toContain(FFFD);
    expect(url.toUpperCase()).not.toContain('%EF%BF%BD');
  });

  it('acentos e emojis viram UTF-8 válido no link', () => {
    expect(url).toContain(encodeURIComponent('São José'));
    expect(url).toContain('S%C3%A3o%20Jos%C3%A9');
    expect(url).toContain('%F0%9F%8D%95'); // 🍕 em 4 bytes
    expect(url).toContain('%0A'); // quebras de linha preservadas
  });

  it('acentos decompostos (NFD) são normalizados sem perda', () => {
    const nfd = 'São José, coração, açúcar, maçã'.normalize('NFD');
    const out = decodeText(whatsappUrl(nfd));
    expect(out).toBe('São José, coração, açúcar, maçã');
    expect(out).toBe(out.normalize('NFC'));
  });

  it('emoji cortado ao meio (surrogate solto) não quebra o link nem gera U+FFFD', () => {
    const broken = 'Obs.: capricha 🍕'.slice(0, -1); // metade de um emoji
    expect(() => encodeURIComponent(broken)).toThrow(URIError);
    expect(() => whatsappUrl(broken)).not.toThrow();
    const out = decodeText(whatsappUrl(broken));
    expect(out).toBe('Obs.: capricha ');
    expect(out).not.toContain(FFFD);
  });

  it('cleanMessageText remove só caracteres inválidos/invisíveis', () => {
    expect(cleanMessageText(`a${FFFD}b\u0007c\r\nd`)).toBe('ab' + 'c\nd');
    expect(cleanMessageText('Coração 🍕\n— R$ 45,90')).toBe('Coração 🍕\n— R$ 45,90');
  });

  it('link de conversa simples também preserva o texto', () => {
    expect(decodeText(whatsappChatUrl())).toBe('Olá! Vim pelo site da Fiorella.');
  });
});

describe('Arquivos do projeto', () => {
  const root = path.resolve(import.meta.dirname, '../..');
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      if (['node_modules', 'dist', '.git', '.claude', 'assets-src'].includes(name)) continue;
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (/\.(tsx?|mjs|json|md|html|css|webmanifest|yml)$/.test(name)) files.push(full);
    }
  };
  walk(path.join(root, 'src'));
  walk(path.join(root, 'docs'));
  walk(path.join(root, 'scripts'));
  walk(path.join(root, 'public'));
  files.push(path.join(root, 'index.html'), path.join(root, 'README.md'));

  it('todos os arquivos de texto são UTF-8 válido, sem BOM e sem U+FFFD', () => {
    expect(files.length).toBeGreaterThan(40);
    const decoder = new TextDecoder('utf-8', { fatal: true });
    for (const f of files) {
      const buf = readFileSync(f);
      expect(() => decoder.decode(buf), f).not.toThrow();
      expect(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf, `${f} tem BOM`).toBe(false);
      expect(decoder.decode(buf).includes(FFFD), `${f} contém U+FFFD`).toBe(false);
    }
  });

  it('nenhum link do site usa wa.me', () => {
    for (const f of files.filter((x) => x.includes(`${path.sep}src${path.sep}`) && !x.includes('__tests__'))) {
      const code = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      expect(code.includes('https://wa.me/'), f).toBe(false);
    }
  });
});
