import { store, type PaymentMethodId } from '../config/store';
import { getProduct } from '../data/catalog';
import type { Selections } from '../data/types';
import { formatStoreDateTime } from '../utils/hours';
import { formatMoney } from '../utils/money';
import { lineTotal, sanitizeSelections, unitPrice } from '../utils/pricing';

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  selections: Selections;
  note: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
}

export interface DeliveryInfo {
  method: 'delivery' | 'pickup';
  zipcode: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
  courierNote: string;
}

export interface PaymentInfo {
  method: PaymentMethodId | '';
  needsChange: boolean;
  /** Troco para (centavos) */
  changeFor: number | null;
}

export interface OrderDetail {
  label: string;
  /** Quantidade (para esfihas e opções repetíveis) */
  qty?: number;
  /** Valor exibido ao lado (centavos) — ausente quando a regra é "sabor mais caro" */
  price?: number;
}

export interface OrderLine {
  key: string;
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  details: OrderDetail[];
  pricingNote?: string;
  note: string;
}

export interface Totals {
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

export function describeItem(item: CartItem): OrderLine | null {
  const product = getProduct(item.productId);
  if (!product) return null;
  const selections = sanitizeSelections(product, item.selections);
  const details: OrderDetail[] = [];
  let pricingNote: string | undefined;
  for (const g of product.groups) {
    const sel = selections[g.id] ?? {};
    const chosen = g.options.filter((o) => (sel[o.id] ?? 0) > 0);
    if (g.pricing === 'highest' && chosen.length > 1) {
      for (const o of chosen) details.push({ label: o.name });
      pricingNote = 'Valor pelo sabor de maior preço';
    } else {
      for (const o of chosen) {
        const qty = sel[o.id];
        details.push({ label: o.name, qty: g.max > 1 ? qty : undefined, price: o.price * qty });
      }
    }
  }
  return {
    key: item.key,
    productId: product.id,
    name: product.name,
    quantity: item.quantity,
    unitPrice: unitPrice(product, selections),
    total: lineTotal(product, selections, item.quantity),
    details,
    pricingNote,
    note: item.note.trim(),
  };
}

export function deliveryFeeFor(delivery: Pick<DeliveryInfo, 'method' | 'neighborhood'> | null): number {
  if (delivery?.method === 'pickup') return 0;
  const table = store.delivery.neighborhoods;
  if (table.length && delivery?.neighborhood) {
    const found = table.find((n) => n.name === delivery.neighborhood);
    if (found) return found.fee;
  }
  return store.delivery.fixedFee;
}

export function computeTotals(items: CartItem[], delivery: Pick<DeliveryInfo, 'method' | 'neighborhood'> | null): Totals {
  const lines = items.map(describeItem).filter((l): l is OrderLine => l !== null);
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const deliveryFee = lines.length ? deliveryFeeFor(delivery) : 0;
  return {
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    itemCount: lines.reduce((n, l) => n + l.quantity, 0),
  };
}

/** Identificador local de 9 dígitos (sem backend). */
export function generateOrderId(now = Date.now()): string {
  const time = Math.floor(now / 1000) % 1_000_000;
  const rand = Math.floor(Math.random() * 1000);
  return `${String(time).padStart(6, '0')}${String(rand).padStart(3, '0')}`;
}

export interface Order {
  id: string;
  createdAt: string;
  dateLabel: string;
  customer: CustomerInfo;
  delivery: DeliveryInfo;
  payment: PaymentInfo;
  lines: OrderLine[];
  totals: Totals;
}

export function createOrder(
  items: CartItem[],
  customer: CustomerInfo,
  delivery: DeliveryInfo,
  payment: PaymentInfo,
  now = new Date(),
): Order {
  const lines = items.map(describeItem).filter((l): l is OrderLine => l !== null);
  return {
    id: generateOrderId(now.getTime()),
    createdAt: now.toISOString(),
    dateLabel: formatStoreDateTime(now),
    customer: { name: customer.name.trim(), phone: customer.phone.trim() },
    delivery,
    payment,
    lines,
    totals: computeTotals(items, delivery),
  };
}

const SEP = '------------------------------';

export function paymentLabel(payment: PaymentInfo): string {
  const method = store.paymentMethods.find((m) => m.id === payment.method);
  return method?.messageLabel ?? '';
}

export function buildWhatsAppMessage(order: Order): string {
  const L: string[] = [];
  L.push(`🍕 NOVO PEDIDO — ${store.messageTitle}`, '');
  L.push(`Pedido: #${order.id}`, `Data: ${order.dateLabel}`, '');
  L.push('👤 CLIENTE', `Nome: ${order.customer.name}`, `Telefone: ${order.customer.phone}`, '');

  if (order.delivery.method === 'pickup') {
    L.push('🏪 RETIRADA NO BALCÃO', `Endereço da loja: ${store.address.full}`, '');
  } else {
    const d = order.delivery;
    L.push('📍 ENDEREÇO');
    L.push(`Rua: ${d.street.trim()}`, `Número: ${d.number.trim()}`, `Bairro: ${d.neighborhood.trim()}`);
    L.push(`Complemento: ${d.complement.trim()}`, `Referência: ${d.reference.trim()}`);
    if (d.zipcode.trim()) L.push(`CEP: ${d.zipcode.trim()}`);
    L.push(`Cidade: ${store.delivery.city}/${store.address.state}`);
    if (d.courierNote.trim()) L.push(`Obs. para o entregador: ${d.courierNote.trim()}`);
    L.push('');
  }

  L.push(SEP, '', '🛒 ITENS DO PEDIDO', '');
  for (const line of order.lines) {
    const each = line.quantity > 1 ? ` (${formatMoney(line.unitPrice)} cada)` : '';
    L.push(`${line.quantity}x ${line.name} — ${formatMoney(line.total)}${each}`);
    if (line.details.length || line.note || line.pricingNote) L.push('');
    for (const d of line.details) {
      const qty = d.qty ? ` x${d.qty}` : '';
      const price = d.price !== undefined && d.price > 0 ? ` — ${formatMoney(d.price)}` : '';
      L.push(`   ${d.label}${qty}${price}`);
    }
    if (line.pricingNote) L.push(`   (${line.pricingNote})`);
    if (line.note) L.push(`   Obs.: ${line.note}`);
    L.push('');
  }

  L.push(SEP, '', 'Resumo:', `Itens: ${formatMoney(order.totals.subtotal)}`);
  L.push(order.delivery.method === 'pickup' ? 'Entrega: retirada (sem taxa)' : `Entrega: ${formatMoney(order.totals.deliveryFee)}`);
  L.push('', `TOTAL: ${formatMoney(order.totals.total)}`, '');

  L.push('💳 PAGAMENTO', paymentLabel(order.payment));
  if (order.payment.method === 'dinheiro') {
    L.push(
      order.payment.needsChange && order.payment.changeFor
        ? `Troco para: ${formatMoney(order.payment.changeFor)}`
        : 'Não precisa de troco',
    );
  }
  L.push('', SEP, '', 'Pedido realizado pelo site oficial', store.messageTitle);
  return cleanMessageText(L.join('\n'));
}

/**
 * Deixa o texto seguro para o WhatsApp sem perder acentos nem emojis:
 * - normaliza em NFC (acentos compostos viram um único caractere);
 * - remove surrogates "soltos" (ex.: emoji cortado pelo limite de caracteres de um campo),
 *   que fariam o encodeURIComponent lançar URIError;
 * - remove caracteres de controle invisíveis (mantém quebras de linha) e qualquer U+FFFD.
 */
export function cleanMessageText(text: string): string {
  return text
    .replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '')
    .normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F\uFFFD]/g, '');
}

/**
 * Link que abre a conversa com a mensagem pronta (o cliente ainda precisa tocar em "Enviar").
 *
 * Usa https://api.whatsapp.com/send diretamente, e NÃO https://wa.me: verificado em 11/12/2026 que o
 * redirecionamento do wa.me troca caracteres de 4 bytes em UTF-8 (emojis como 🍕 🛒 💳) por U+FFFD (o losango com interrogação),
 * enquanto o api.whatsapp.com/send preserva o texto (desktop, Android e iPhone). Acentos não eram afetados.
 * O texto continua codificado com encodeURIComponent (UTF-8, percent-encoding).
 */
export function whatsappUrl(message: string, phone: string = store.whatsapp): string {
  return `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(cleanMessageText(message))}`;
}

/** Conversa sem pedido (botões “Falar no WhatsApp”). */
export const whatsappChatUrl = (text = 'Olá! Vim pelo site da Fiorella.') => whatsappUrl(text);
