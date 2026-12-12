import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  /** center: diálogo central no desktop; right: painel lateral no desktop. No celular ambos viram bottom sheet. */
  placement?: 'center' | 'right';
  title?: string;
  /** Esconde o título visualmente (continua acessível) */
  hideTitle?: boolean;
  children: ReactNode;
  className?: string;
  /** Largura máxima no desktop */
  maxWidth?: string;
  /** Desativa o fechamento por clique no fundo */
  persistent?: boolean;
}

let openCount = 0;

/*
 * Integração com o botão "voltar" (Android/iOS): cada painel aberto empilha uma entrada no
 * histórico. Voltar fecha apenas o painel do topo. Fechamentos pelo próprio site consomem a
 * entrada com history.back(), cujo evento é ignorado (pendingBack).
 */
const sheetStack: { id: number; close: () => void }[] = [];
let pendingBack = 0;
const afterBack: (() => void)[] = [];
let listening = false;

function ensureListener() {
  if (listening) return;
  listening = true;
  window.addEventListener('popstate', () => {
    if (pendingBack > 0) {
      pendingBack--;
      if (pendingBack === 0) afterBack.splice(0).forEach((fn) => fn());
      return;
    }
    const top = sheetStack.pop();
    top?.close();
  });
}

function pushSheet(id: number, close: () => void) {
  ensureListener();
  const doPush = () => {
    if (!sheetStack.some((s) => s.id === id)) return;
    window.history.pushState({ fiorellaSheet: id }, '');
  };
  sheetStack.push({ id, close });
  if (pendingBack > 0) afterBack.push(doPush);
  else doPush();
}

function popSheet(id: number) {
  const idx = sheetStack.findIndex((s) => s.id === id);
  if (idx === -1) return; // já fechado pelo botão voltar
  sheetStack.splice(idx, 1);
  if ((window.history.state as { fiorellaSheet?: number } | null)?.fiorellaSheet === id) {
    pendingBack++;
    window.history.back();
  }
}

/** Modal/drawer acessível: foco, Esc, bloqueio de rolagem e botão "voltar" do celular fecham o painel. */
export function Sheet({ open, onClose, placement = 'center', title, hideTitle, children, className = '', maxWidth = '640px', persistent }: Props) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    openCount++;
    document.documentElement.style.overflow = 'hidden';

    const sheetId = Math.random();
    pushSheet(sheetId, () => onCloseRef.current());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input:not([disabled]), select, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => panelRef.current?.focus({ preventScroll: true }), 50);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      openCount--;
      if (openCount <= 0) {
        openCount = 0;
        document.documentElement.style.overflow = '';
      }
      popSheet(sheetId);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const isRight = placement === 'right';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center" role="presentation">
          <motion.div
            className="absolute inset-0 bg-ink/55 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={persistent ? undefined : onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            className={`relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-lift outline-none md:max-h-[90vh] ${
              isRight ? 'md:fixed md:inset-y-0 md:right-0 md:max-h-none md:rounded-none md:rounded-l-[28px]' : 'md:rounded-[28px]'
            } ${className}`}
            style={isRight ? undefined : { maxWidth }}
            initial={isRight ? { y: '100%', x: 0 } : { y: '100%', opacity: 1 }}
            animate={{ y: 0, x: 0, opacity: 1 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320, mass: 0.9 }}
          >
            <div className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-ink/15 md:hidden" aria-hidden="true" />
            {title && (
              <div className={`flex shrink-0 items-center justify-between gap-4 px-5 pt-3 pb-2 md:px-7 md:pt-6 ${hideTitle ? 'sr-only' : ''}`}>
                <h2 id={titleId} className="font-display-tight text-2xl font-semibold text-ink md:text-[28px]">
                  {title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-sand text-ink transition hover:bg-line"
                  aria-label="Fechar"
                >
                  <X className="size-5" />
                </button>
              </div>
            )}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
