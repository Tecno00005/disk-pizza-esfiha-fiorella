import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { getProduct } from '../data/catalog';
import type { Selections } from '../data/types';
import { computeTotals, type CartItem, type Totals } from '../services/order';
import { sanitizeSelections, validateSelections } from '../utils/pricing';

const STORAGE_KEY = 'fiorella:cart:v1';

type Action =
  | { type: 'add'; item: CartItem }
  | { type: 'replace'; key: string; item: CartItem }
  | { type: 'qty'; key: string; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' }
  | { type: 'set'; items: CartItem[] };

function reducer(state: CartItem[], action: Action): CartItem[] {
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

function signature(i: CartItem) {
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

/** Lê o carrinho salvo, descartando itens que não existem mais ou ficaram inválidos. */
function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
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

export const newKey = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

interface CartContextValue {
  items: CartItem[];
  totals: Totals;
  count: number;
  add: (productId: string, selections: Selections, quantity: number, note: string) => void;
  replace: (key: string, productId: string, selections: Selections, quantity: number, note: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* armazenamento indisponível (modo privado) — o carrinho segue em memória */
    }
  }, [items]);

  // Sincroniza entre abas
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        dispatch({ type: 'set', items: loadCart() });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const add = useCallback((productId: string, selections: Selections, quantity: number, note: string) => {
    dispatch({ type: 'add', item: { key: newKey(), productId, selections, quantity, note } });
  }, []);
  const replace = useCallback(
    (key: string, productId: string, selections: Selections, quantity: number, note: string) =>
      dispatch({ type: 'replace', key, item: { key, productId, selections, quantity, note } }),
    [],
  );
  const setQuantity = useCallback((key: string, quantity: number) => dispatch({ type: 'qty', key, quantity }), []);
  const remove = useCallback((key: string) => dispatch({ type: 'remove', key }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo<CartContextValue>(() => {
    const totals = computeTotals(items, { method: 'delivery', neighborhood: '' });
    return { items, totals, count: totals.itemCount, add, replace, setQuantity, remove, clear };
  }, [items, add, replace, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart fora do CartProvider');
  return ctx;
}
