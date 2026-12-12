const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Formata centavos como "R$ 12,50" (com espaço normal, seguro para WhatsApp). */
export function formatMoney(cents: number): string {
  return brl.format(cents / 100).replace(/ /g, ' ');
}

/** Converte "12,50" / "12.50" / "R$ 12,50" em centavos. Retorna null se inválido. */
export function parseMoney(input: string): number | null {
  const cleaned = input.replace(/[^\d,.]/g, '');
  if (!cleaned) return null;
  const normalized = cleaned.includes(',') ? cleaned.replace(/\./g, '').replace(',', '.') : cleaned;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value * 100);
}
