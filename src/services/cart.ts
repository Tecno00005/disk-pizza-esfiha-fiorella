import { getProduct } from '../data/catalog';
import { sanitizeSelections, validateSelections } from '../utils/pricing';
import type { CartItem } from './order';

/** Lógica pura do carrinho (sem React), testável sem navegador. */

export const STORAGE_KEY = 'fiorella:cart:v1';

export type CartAction =
  | { type: 'add'; item: CartItem }
  | { type: 'replace'; key: string; item: CartItem }
  | { type: 'qty'; key: string; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' }
  | { type: 'set'; items: CartItem[] };

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      // Mesmo produto com as mesmas escolhas e observação => soma quantidade
      const sig = signature(action.item);
      const existing = state.find((i) => signature(i) === sig);
      if (existing) {
        return state.map((i) => (i === existing ? { ...i, quantity: Math.min(99, i.quantity + action.item.quantity) } : i));
      }
      return [...state, action.item];
    }
    case 'replace':
      return state.map((i) => (i.key === action.key ? { ...action.item, key: action.key } : i));
    case 'qty':
      if (action.quantity <= 0) return state.filter((i) => i.key !== action.key);
      return state.map((i) => (i.key === action.key ? { ...i, quantity: Math.min(99, action.quantity) } : i));
    case 'remove':
      return state.filter((i) => i.key !== action.key);
    case 'clear':
      return [];
    case 'set':
      return action.items;
  }
}

export function signature(i: CartItem) {
  const sel = Object.keys(i.selections)
    .sort()
    .map((g) =>
      `${g}:${Object.keys(i.selections[g])
        .sort()
        .map((o) => `${o}x${i.selections[g][o]}`)
        .join(',')}`,
    )
    .join('|');
  return `${i.productId}#${sel}#${i.note.trim()}`;
}

type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem'>;

const browserStorage = (): KeyValueStorage | null => (typeof localStorage === 'undefined' ? null : localStorage);

/** Lê o carrinho salvo, descartando itens que não existem mais ou ficaram inválidos. */
export function loadCart(storage: KeyValueStorage | null = browserStorage()): CartItem[] {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((i) => {
      const product = getProduct(String(i.productId));
      if (!product || typeof i.key !== 'string') return [];
      const selections = sanitizeSelections(product, i.selections ?? {});
      if (validateSelections(product, selections).length) return [];
      const quantity = Math.max(1, Math.min(99, Math.floor(Number(i.quantity) || 1)));
      return [{ key: i.key, productId: product.id, quantity, selections, note: String(i.note ?? '').slice(0, 280) }];
    });
  } catch {
    return [];
  }
}

/** Salva o carrinho (LocalStorage). Falhas (modo privado, cota) são ignoradas: o carrinho segue em memória. */
export function saveCart(items: CartItem[], storage: KeyValueStorage | null = browserStorage()) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* armazenamento indisponível */
  }
}
