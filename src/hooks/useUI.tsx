import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Selections } from '../data/types';

export interface ProductModalState {
  productId: string;
  /** Edição de um item existente do carrinho */
  editKey?: string;
  initialSelections?: Selections;
  initialQuantity?: number;
  initialNote?: string;
}

export interface Toast {
  id: number;
  title: string;
  description?: string;
}

interface UIContextValue {
  productModal: ProductModalState | null;
  openProduct: (state: ProductModalState) => void;
  closeProduct: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  infoOpen: boolean;
  setInfoOpen: (open: boolean) => void;
  toasts: Toast[];
  toast: (title: string, description?: string) => void;
  dismissToast: (id: number) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [productModal, setProductModal] = useState<ProductModalState | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const seq = useRef(0);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback(
    (title: string, description?: string) => {
      const id = ++seq.current;
      setToasts((t) => [...t.slice(-2), { id, title, description }]);
      window.setTimeout(() => dismissToast(id), 2800);
    },
    [dismissToast],
  );

  // Ao abrir o carrinho ou o checkout, o aviso "Adicionado" some para não cobrir o título do painel.
  useEffect(() => {
    if (cartOpen || checkoutOpen) setToasts([]);
  }, [cartOpen, checkoutOpen]);

  const value = useMemo<UIContextValue>(
    () => ({
      productModal,
      openProduct: setProductModal,
      closeProduct: () => setProductModal(null),
      cartOpen,
      setCartOpen,
      checkoutOpen,
      setCheckoutOpen,
      infoOpen,
      setInfoOpen,
      toasts,
      toast,
      dismissToast,
    }),
    [productModal, cartOpen, checkoutOpen, infoOpen, toasts, toast, dismissToast],
  );
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI fora do UIProvider');
  return ctx;
}
