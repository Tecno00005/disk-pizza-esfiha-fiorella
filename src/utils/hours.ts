import { store } from '../config/store';

const WEEKDAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** Dia da semana (0–6) e minutos desde meia-noite no fuso da loja. */
export function nowInStore(date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: store.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  return { day: WEEKDAYS[get('weekday')] ?? 0, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export interface StoreStatus {
  open: boolean;
  /** Texto curto: "Aberto até 23:00" / "Fechado · abre terça às 18:30" */
  label: string;
  todayLabel: string;
  todayIndex: number;
}

export function getStoreStatus(date = new Date()): StoreStatus {
  const { day, minutes } = nowInStore(date);
  const today = store.openingHours.find((h) => h.day === day);
  const todayLabel = today?.shifts.length
    ? today.shifts.map((s) => `${s.open} – ${s.close}`).join(' · ')
    : 'Fechado hoje';

  for (const s of today?.shifts ?? []) {
    if (minutes >= toMinutes(s.open) && minutes <= toMinutes(s.close)) {
      return { open: true, label: `Aberto até ${s.close}`, todayLabel, todayIndex: day };
    }
  }

  // Próxima abertura (hoje mais tarde ou nos próximos 7 dias)
  for (let offset = 0; offset < 8; offset++) {
    const d = (day + offset) % 7;
    const h = store.openingHours.find((x) => x.day === d);
    for (const s of h?.shifts ?? []) {
      if (offset === 0 && toMinutes(s.open) <= minutes) continue;
      const when = offset === 0 ? 'hoje' : offset === 1 ? 'amanhã' : h!.label.toLowerCase();
      return { open: false, label: `Fechado · abre ${when} às ${s.open}`, todayLabel, todayIndex: day };
    }
  }
  return { open: false, label: 'Fechado', todayLabel, todayIndex: day };
}

/** Data e hora atuais formatadas no fuso de São Paulo: "11/12/2026 - 20:38". */
export function formatStoreDateTime(date = new Date()): string {
  const d = new Intl.DateTimeFormat('pt-BR', {
    timeZone: store.timezone,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
  const t = new Intl.DateTimeFormat('pt-BR', {
    timeZone: store.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
  return `${d} - ${t}`;
}

/** Pedido pode ser enviado agora? Fora do horário, só se o bloqueio estiver desligado em config/store.ts. */
export function ordersAllowed(date = new Date()): boolean {
  return !store.blockOrdersWhenClosed || getStoreStatus(date).open;
}
