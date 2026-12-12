/**
 * Gera o "Pix Copia e Cola" (BR Code estático, padrão EMV do Banco Central)
 * a partir da chave oficial configurada em src/config/store.ts.
 * Não há processamento de pagamento: o cliente paga pelo app do próprio banco.
 */

function field(id: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${id}${len}${value}`;
}

function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

const ascii = (s: string, max: number) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9 ]/g, '')
    .toUpperCase()
    .slice(0, max)
    .trim();

export interface PixPayloadInput {
  key: string;
  receiverName: string;
  receiverCity: string;
  /** Valor em centavos (opcional) */
  amount?: number;
  /** Identificador da transação (até 25 caracteres alfanuméricos) */
  txid?: string;
}

export function buildPixPayload({ key, receiverName, receiverCity, amount, txid }: PixPayloadInput): string {
  const merchantAccount = field('00', 'br.gov.bcb.pix') + field('01', key);
  const tx = (txid ?? '***').replace(/[^A-Za-z0-9*]/g, '').slice(0, 25) || '***';
  let payload =
    field('00', '01') +
    field('26', merchantAccount) +
    field('52', '0000') +
    field('53', '986') +
    (amount && amount > 0 ? field('54', (amount / 100).toFixed(2)) : '') +
    field('58', 'BR') +
    field('59', ascii(receiverName, 25)) +
    field('60', ascii(receiverCity, 15)) +
    field('62', field('05', tx));
  payload += '6304';
  return payload + crc16(payload);
}
