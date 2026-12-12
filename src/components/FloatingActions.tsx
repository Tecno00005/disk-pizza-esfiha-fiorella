import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, ShoppingBag } from 'lucide-react';
import { store } from '../config/store';
import { useCart } from '../hooks/useCart';
import { useUI } from '../hooks/useUI';
import { formatMoney } from '../utils/money';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingActions() {
  const { count, totals } = useCart();
  const { setCartOpen, toasts, dismissToast } = useUI();

  return (
    <>
      {/* Toasts */}
      <div className="pointer-events-none fixed inset-x-0 top-20 z-[70] flex flex-col items-center gap-2 px-4 md:top-24" aria-live="polite" role="status">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.button
              key={t.id}
              type="button"
              onClick={() => dismissToast(t.id)}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink py-3 pr-5 pl-3 text-left text-cream shadow-lift"
            >
              <span className="grid size-9 place-items-center rounded-full bg-basil">
                <ShoppingBag className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold">{t.title}</span>
                {t.description && <span className="block text-[13px] text-cream/70">{t.description}</span>}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Barra do carrinho no celular */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            exit={{ y: 120 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
          >
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex h-[58px] w-full items-center gap-3 rounded-full bg-tomato pr-4 pl-2 text-white shadow-[0_18px_40px_-14px_rgb(200_52_31)]"
            >
              <span className="tabular grid size-[42px] place-items-center rounded-full bg-white/15 text-sm font-extrabold">{count}</span>
              <span className="flex-1 text-left text-[16px] font-bold">Ver carrinho</span>
              <span className="tabular text-[16px] font-bold">{formatMoney(totals.subtotal)}</span>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp flutuante */}
      <a
        href={`https://wa.me/${store.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Fiorella.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com a Fiorella no WhatsApp ${store.whatsappDisplay}`}
        className={`fixed right-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgb(0_0_0/0.45)] transition hover:scale-105 md:right-6 md:bottom-6 ${
          count > 0 ? 'bottom-[88px]' : 'bottom-5'
        }`}
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
