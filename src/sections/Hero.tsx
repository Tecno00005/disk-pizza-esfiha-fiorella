import { motion } from 'framer-motion';
import { ArrowDown, Bike, Star, Timer } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { deliveryTime, store } from '../config/store';
import { asset } from '../components/Img';
import { formatMoney } from '../utils/money';
import { useStoreStatus } from '../hooks/useStoreStatus';
import { products } from '../data/catalog';
import { fromPrice } from '../utils/pricing';

const esfihaFrom = Math.min(...products.filter((p) => p.kind === 'esfiha').map(fromPrice));

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.12 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function Hero() {
  const status = useStoreStatus();
  const ref = useRef<HTMLElement>(null);

  // A pizza só gira enquanto o hero está na tela.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-offscreen', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="topo" className="grain relative isolate overflow-hidden bg-ink text-cream">
      {/* Luz quente de fundo */}
      <div
        className="absolute inset-0 -z-10 opacity-90"
        style={{
          background:
            'radial-gradient(60% 70% at 78% 45%, rgb(200 52 31 / 0.35), transparent 70%), radial-gradient(50% 60% at 10% 100%, rgb(232 178 58 / 0.14), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-28 pb-16 lg:min-h-[100svh] md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
        <div className="relative z-10">
          <motion.p
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-cream/85"
          >
            <span className={`size-2 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-gold'}`} />
            {store.address.city}/{store.address.state} · {status.label}
          </motion.p>

          <motion.h1
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="font-display-tight text-[44px] leading-[0.98] font-semibold text-balance sm:text-6xl lg:text-[84px]"
          >
            Momentos especiais merecem uma{' '}
            <span className="relative whitespace-nowrap text-gold italic">
              Fiorella
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 18" fill="none" aria-hidden="true">
                <path d="M3 13c60-9 170-12 294-4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".7" />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p custom={2} variants={fade} initial="hidden" animate="show" className="mt-7 max-w-xl text-lg leading-relaxed text-cream/75 md:text-xl">
            Pizzas e esfihas preparadas para transformar sua fome em um momento especial.
          </motion.p>

          <motion.div custom={3} variants={fade} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#cardapio"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-tomato pr-3 pl-7 text-[17px] font-bold text-white shadow-[0_18px_40px_-16px_rgb(200_52_31)] transition hover:bg-[#d8432c]"
            >
              Explore nosso cardápio
              <span className="grid size-9 place-items-center rounded-full bg-white/15 transition group-hover:translate-y-0.5">
                <ArrowDown className="size-5" aria-hidden="true" />
              </span>
            </a>
            <a
              href="#sabores"
              className="inline-flex h-14 items-center rounded-full px-6 text-[16px] font-semibold text-cream/90 ring-1 ring-white/20 transition hover:bg-white/10"
            >
              Ver os sabores
            </a>
          </motion.div>

          <motion.dl custom={4} variants={fade} initial="hidden" animate="show" className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-cream/55 uppercase">
                <Star className="size-3.5" aria-hidden="true" /> Avaliação
              </dt>
              <dd className="mt-1 font-display-tight text-xl font-semibold whitespace-nowrap sm:text-2xl">{store.rating.toFixed(1)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-cream/55 uppercase">
                <Timer className="size-3.5" aria-hidden="true" /> Entrega
              </dt>
              <dd className="mt-1 font-display-tight text-xl font-semibold whitespace-nowrap sm:text-2xl">{deliveryTime.short}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-cream/55 uppercase">
                <Bike className="size-3.5" aria-hidden="true" /> Taxa
              </dt>
              <dd className="mt-1 font-display-tight text-xl font-semibold whitespace-nowrap sm:text-2xl">{formatMoney(store.delivery.fixedFee)}</dd>
            </div>
          </motion.dl>
        </div>

        {/* Pizza em destaque */}
        <div className="relative mx-auto -mt-2 w-[min(78vw,560px)] lg:mt-0 lg:w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square"
          >
            <div className="absolute inset-[-8%] rounded-full border border-dashed border-gold/25" aria-hidden="true" />
            <div className="absolute inset-[-16%] hidden rounded-full border border-white/5 md:block" aria-hidden="true" />
            {/* Sombra fixa atrás da pizza (não gira junto: menos trabalho de composição). */}
            <div className="absolute inset-0 rounded-full shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9),0_0_0_10px_rgb(255_255_255/0.03)]" aria-hidden="true" />
            <div className="animate-spin-slow absolute inset-0 overflow-hidden rounded-full">
              <picture>
                <source media="(min-width: 768px)" srcSet={asset('banners/hero-pepperoni-1600.webp')} />
                <img
                  src={asset('banners/hero-pepperoni-800.webp')}
                  alt="Pizza de pepperoni recém-saída do forno vista de cima"
                  className="h-full w-full scale-[1.42] object-cover"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="absolute top-[8%] -right-1 rounded-2xl bg-paper px-4 py-3 text-ink shadow-lift md:right-0"
          >
            <p className="text-[11px] font-bold tracking-[0.16em] text-muted uppercase">Esfihas</p>
            <p className="font-display-tight text-xl font-semibold">a partir de {formatMoney(esfihaFrom)}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="absolute bottom-[10%] -left-1 flex items-center gap-3 rounded-2xl bg-basil px-4 py-3 text-cream shadow-lift md:left-0"
          >
            <span className="font-display-tight text-3xl font-semibold">35</span>
            <span className="text-[13px] leading-tight font-semibold">
              cm na pizza
              <br />
              grande
            </span>
          </motion.div>
        </div>
      </div>

      <div className="checker-edge h-4 w-full opacity-90" aria-hidden="true" />
    </section>
  );
}
