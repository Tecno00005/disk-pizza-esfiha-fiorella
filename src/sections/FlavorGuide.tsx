import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildFlavorCatalog } from '../data/catalog';
import { useUI } from '../hooks/useUI';
import { formatMoney } from '../utils/money';

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const flavors = buildFlavorCatalog();

export function FlavorGuide() {
  const { openProduct } = useUI();
  const [tab, setTab] = useState<'salgada' | 'doce'>('salgada');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return flavors.filter((f) => f.kind === tab && (!q || normalize(`${f.name} ${f.description}`).includes(q)));
  }, [tab, query]);

  const count = (k: 'salgada' | 'doce') => flavors.filter((f) => f.kind === k).length;

  return (
    <section id="sabores" className="relative overflow-hidden bg-wine-deep py-20 text-cream md:py-28" aria-labelledby="sabores-title">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(40% 50% at 90% 0%, rgb(232 178 58 / 0.18), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgb(200 52 31 / 0.35), transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-[0.22em] text-gold uppercase">Carta de sabores</p>
            <h2 id="sabores-title" className="mt-3 font-display-tight text-4xl leading-[1.02] font-semibold text-balance md:text-6xl">
              {count('salgada')} sabores salgados, {count('doce')} doces. <span className="text-gold italic">Qual é o seu?</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-cream/70">
            Todos os ingredientes e preços da pizza média (30 cm) e grande (35 cm). Toque no tamanho para já começar seu pedido com o sabor escolhido.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-full bg-white/8 p-1 ring-1 ring-white/10" role="tablist" aria-label="Tipo de sabor">
            {(['salgada', 'doce'] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className={`h-11 rounded-full px-5 text-[15px] font-bold transition ${tab === k ? 'bg-cream text-wine-deep' : 'text-cream/75 hover:text-cream'}`}
              >
                {k === 'salgada' ? 'Salgadas' : 'Doces'} <span className="tabular opacity-60">{count(k)}</span>
              </button>
            ))}
          </div>
          <div className="relative sm:ml-auto sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-cream/50" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar ingrediente: bacon, catupiry…"
              aria-label="Buscar sabor ou ingrediente"
              className="h-11 w-full rounded-full border border-white/15 bg-white/8 pr-4 pl-11 text-[15px] text-cream placeholder:text-cream/45 focus:border-gold focus:ring-4 focus:ring-gold/20 focus:outline-none"
            />
          </div>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-[28px] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
          {list.map((f, i) => (
            <motion.li
              key={f.key}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.03 }}
              className="flex flex-col bg-wine-deep p-5 transition hover:bg-[#5a1714]"
            >
              <h3 className="font-display-tight text-[22px] font-semibold">{f.name}</h3>
              <p className="mt-1 text-[14px] leading-snug text-cream/65">{f.description}</p>
              <div className="mt-auto flex gap-2 pt-4">
                {f.offers.map((o) => (
                  <button
                    key={o.productId}
                    type="button"
                    onClick={() => openProduct({ productId: o.productId, initialSelections: { [o.groupId]: { [o.optionId]: 1 } } })}
                    className="flex flex-1 flex-col items-start rounded-2xl bg-white/6 px-3.5 py-2.5 text-left ring-1 ring-white/10 transition hover:bg-cream hover:text-wine-deep"
                    aria-label={`Pedir ${f.name} tamanho ${o.label}, ${formatMoney(o.price)}`}
                  >
                    <span className="text-[11px] font-bold tracking-[0.14em] uppercase opacity-70">{o.label}</span>
                    <span className="tabular text-[16px] font-bold">{formatMoney(o.price)}</span>
                  </button>
                ))}
              </div>
            </motion.li>
          ))}
          {list.length === 0 && <li className="bg-wine-deep p-8 text-center text-cream/70 sm:col-span-2 lg:col-span-3">Nenhum sabor com “{query}”.</li>}
        </ul>
        <p className="mt-6 text-sm text-cream/60">
          Quer combinar? Escolha uma <a href="#cat-pizzas-meio-a-meio" className="font-bold text-gold underline-offset-4 hover:underline">pizza meio a meio</a> com 2 ou 3 sabores.
        </p>
      </div>
    </section>
  );
}
