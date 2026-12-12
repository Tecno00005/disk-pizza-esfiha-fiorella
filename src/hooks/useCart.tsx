import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import type { Selections } from '../data/types';
import { cartReducer, loadCart, saveCart, STORAGE_KEY } from '../services/cart';
import { computeTotals, type Totals } from '../services/order';
import type { CartItem } from '../services/order';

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
  const [items, dispatch] = useReducer(cartReducer, undefined, () => loadCart());

  useEffect(() => saveCart(items), [items]);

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
