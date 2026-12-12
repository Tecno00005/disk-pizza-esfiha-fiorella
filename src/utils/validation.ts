import type { CustomerInfo, DeliveryInfo, PaymentInfo } from '../services/order';

export type Errors<T> = Partial<Record<keyof T, string>>;

export const onlyDigits = (s: string) => s.replace(/\D/g, '');

/** Normaliza telefone BR: remove +55 e mantém DDD + número (10 ou 11 dígitos). */
export function normalizePhone(input: string): string {
  let d = onlyDigits(input);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  if (d.length === 12 && d.startsWith('0')) d = d.slice(1);
  return d;
}

export function maskPhone(input: string): string {
  const d = normalizePhone(input).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function maskCep(input: string): string {
  const d = onlyDigits(input).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

export function validateCustomer(c: CustomerInfo): Errors<CustomerInfo> {
  const e: Errors<CustomerInfo> = {};
  const name = c.name.trim();
  if (!name) e.name = 'Informe seu nome.';
  else if (name.replace(/[^A-Za-zÀ-ÿ]/g, '').length < 3) e.name = 'Digite seu nome completo.';
  const phone = normalizePhone(c.phone);
  if (!phone) e.phone = 'Informe seu telefone/WhatsApp.';
  else if (phone.length < 10 || phone.length > 11) e.phone = 'Telefone inválido. Use DDD + número.';
  else if (phone.length === 11 && phone[2] !== '9') e.phone = 'Celular deve começar com 9 após o DDD.';
  return e;
}

export function validateDelivery(d: DeliveryInfo, neighborhoods: readonly { name: string }[]): Errors<DeliveryInfo> {
  const e: Errors<DeliveryInfo> = {};
  if (d.method === 'pickup') return e;
  if (d.zipcode.trim() && onlyDigits(d.zipcode).length !== 8) e.zipcode = 'CEP deve ter 8 dígitos.';
  if (d.street.trim().length < 3) e.street = 'Informe a rua.';
  if (!d.number.trim()) e.number = 'Informe o número (ou “s/n”).';
  if (!d.neighborhood.trim()) e.neighborhood = 'Informe o bairro.';
  else if (neighborhoods.length && !neighborhoods.some((n) => n.name === d.neighborhood)) e.neighborhood = 'Selecione um bairro da lista.';
  return e;
}

export function validatePayment(p: PaymentInfo, total: number): Errors<PaymentInfo> {
  const e: Errors<PaymentInfo> = {};
  if (!p.method) e.method = 'Escolha a forma de pagamento.';
  if (p.method === 'dinheiro' && p.needsChange) {
    if (!p.changeFor) e.changeFor = 'Informe para quanto precisa de troco.';
    else if (p.changeFor <= total) e.changeFor = 'O valor para troco deve ser maior que o total do pedido.';
  }
  return e;
}
