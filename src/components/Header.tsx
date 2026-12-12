import { motion } from 'framer-motion';
import { Clock3, ShoppingBag, Info } from 'lucide-react';
import { useEffect, useState } from 'react';
import { store } from '../config/store';
import { useCart } from '../hooks/useCart';
import { useStoreStatus } from '../hooks/useStoreStatus';
import { useScrollState } from '../hooks/useHeaderHidden';
import { useUI } from '../hooks/useUI';
import { formatMoney } from '../utils/money';
import { Logo } from './Logo';

const NAV = [
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#sabores', label: 'Sabores' },
  { href: '#casa', label: 'A casa' },
  { href: '#informacoes', label: 'Informações' },
];

export function Header() {
  const { count, totals } = useCart();
  const { setCartOpen, setInfoOpen } = useUI();
  const status = useStoreStatus();
  const { scrolled, hidden } = useScrollState();
  const [bump, setBump] = useState(0);

  useEffect(() => {
    if (count) setBump((b) => b + 1);
  }, [count]);

  const solid = scrolled;

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40"
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
    >
      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid ? 'bg-cream/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-4 md:h-20 md:px-8">
          <a href="#topo" className="flex items-center gap-3" aria-label="Fiorella — início">
            <Logo size={48} className="md:size-[54px]!" />
            <span className={`hidden leading-none sm:block ${solid ? 'text-ink' : 'text-cream'}`}>
              <span className="block font-display-tight text-[22px] font-semibold">Fiorella</span>
              <span className={`mt-1 block text-[11px] font-semibold tracking-[0.22em] uppercase ${solid ? 'text-muted' : 'text-cream/70'}`}>
                Pizza &amp; Esfiha
              </span>
            </span>
          </a>

          <nav aria-label="Principal" className="ml-6 hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`rounded-full px-4 py-2 text-[15px] font-semibold transition ${
                  solid ? 'text-ink-soft hover:bg-sand hover:text-ink' : 'text-cream/85 hover:bg-white/10 hover:text-cream'
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              className={`hidden items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition md:flex ${
                solid ? 'bg-sand text-ink hover:bg-line' : 'bg-white/10 text-cream ring-1 ring-white/15 hover:bg-white/15'
              }`}
            >
              <span className={`size-2 rounded-full ${status.open ? 'bg-emerald-500 shadow-[0_0_0_4px_rgb(16_185_129/0.2)]' : 'bg-tomato'}`} />
              <Clock3 className="size-4 opacity-70" aria-hidden="true" />
              <span>{status.label}</span>
            </button>
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              className={`grid size-11 place-items-center rounded-full md:hidden ${solid ? 'bg-sand text-ink' : 'bg-white/10 text-cream ring-1 ring-white/15'}`}
              aria-label={`Informações da loja — ${status.label}`}
            >
              <Info className="size-5" />
            </button>
            <motion.button
              key={bump}
              type="button"
              onClick={() => setCartOpen(true)}
              initial={bump > 1 ? { scale: 0.92 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              className="relative flex h-11 items-center gap-2 rounded-full bg-tomato pr-4 pl-3.5 text-[15px] font-bold text-white shadow-[0_8px_20px_-8px_rgb(200_52_31/0.8)] transition hover:bg-wine"
              aria-label={`Abrir carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}
            >
              <ShoppingBag className="size-5" aria-hidden="true" />
              <span className="tabular hidden sm:inline">{count ? formatMoney(totals.subtotal) : 'Carrinho'}</span>
              <span
                className={`tabular grid min-w-6 place-items-center rounded-full px-1.5 text-xs leading-6 ${
                  count ? 'bg-gold text-ink' : 'bg-white/20 text-white'
                }`}
              >
                {count}
              </span>
            </motion.button>
          </div>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {store.shortName}: {status.label}
      </span>
    </motion.header>
  );
}
