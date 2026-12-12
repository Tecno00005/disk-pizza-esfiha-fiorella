import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DrinkCard, ProductCard } from '../components/ProductCard';
import { Img } from '../components/Img';
import { categories, categoryCopy, categoryTitle, products, productsByCategory } from '../data/catalog';
import type { Product } from '../data/types';
import { useHeaderHidden } from '../hooks/useHeaderHidden';

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

interface Hit {
  product: Product;
  matched: string[];
}

function search(query: string): Hit[] {
  const q = normalize(query.trim());
  if (!q) return [];
  const hits: Hit[] = [];
  for (const p of products) {
    const own = normalize(`${p.name} ${p.description} ${p.tag ?? ''}`).includes(q);
    const matched = [
      ...new Set(
        p.groups.flatMap((g) => g.options.filter((o) => normalize(`${o.name} ${o.description}`).includes(q)).map((o) => o.name.replace(/^1\/[23]\s+/, ''))),
      ),
    ];
    if (own || matched.length) hits.push({ product: p, matched });
  }
  return hits;
}

/** Barra fixa (busca + categorias). Isolada para que rolagem/scrollspy não re-renderizem o cardápio inteiro. */
function CategoryBar({ query, setQuery }: { query: string; setQuery: (q: string) => void }) {
  const [active, setActive] = useState(categories[0].id);
  const navRef = useRef<HTMLElement>(null);
  const headerHidden = useHeaderHidden();
  const searching = query.trim().length > 0;

  // Scrollspy com IntersectionObserver: a categoria que cruza a linha a 38% da altura da tela fica ativa.
  useEffect(() => {
    if (searching || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.cat ?? categories[0].id;
          if (e.isIntersecting) setActive(id);
          // Voltou para cima do cardápio: a primeira categoria volta a ser a ativa.
          else if (id === categories[0].id && e.boundingClientRect.top > 0) setActive(id);
        }
      },
      { rootMargin: '-38% 0px -61% 0px' },
    );
    categories.forEach((c) => {
      const el = document.getElementById(`cat-${c.slug}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [searching]);

  // Mantém a pílula ativa visível rolando só a barra horizontal (scrollIntoView interrompia a rolagem da página).
  useEffect(() => {
    const nav = navRef.current;
    const el = nav?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    if (!nav || !el || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const jump = (slug: string, id: string) => {
    setQuery('');
    setActive(id);
    window.setTimeout(() => document.getElementById(`cat-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 10);
  };

  return (
    <div
      className={`sticky top-[72px] z-30 mt-8 border-y border-line/80 bg-cream transition-transform duration-300 ease-[var(--ease-out-soft)] will-change-transform md:top-20 ${
        headerHidden ? '-translate-y-[72px] md:-translate-y-20' : 'translate-y-0'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:px-8">
        <div className="relative md:order-2 md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value) document.getElementById('cardapio-lista')?.scrollIntoView({ block: 'start' });
            }}
            placeholder="Buscar pizza, sabor, esfiha, bebida…"
            aria-label="Buscar no cardápio"
            className="h-11 w-full rounded-full border border-line bg-paper pr-10 pl-11 text-[15px] placeholder:text-muted/70 focus:border-gold focus:ring-4 focus:ring-gold/20 focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full hover:bg-sand" aria-label="Limpar busca">
              <X className="size-4" />
            </button>
          )}
        </div>
        <nav ref={navRef} aria-label="Categorias do cardápio" className="no-scrollbar relative -mx-4 flex gap-2 overflow-x-auto px-4 md:order-1 md:mx-0 md:flex-1 md:px-0">
          {categories.map((c) => {
            const isActive = !searching && active === c.id;
            return (
              <button
                key={c.id}
                type="button"
                data-pill={c.id}
                onClick={() => jump(c.slug, c.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`flex h-11 shrink-0 items-center gap-2 rounded-full py-1 pr-4 pl-1 text-[14px] font-bold whitespace-nowrap transition ${
                  isActive ? 'bg-ink text-cream shadow-card' : 'bg-paper text-ink-soft ring-1 ring-line hover:bg-sand'
                }`}
              >
                <Img name={c.banner} variant="banner" sizes="36px" alt="" wrapperClassName="size-9 rounded-full" />
                {categoryTitle(c)}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export function Menu() {
  const [query, setQuery] = useState('');
  const hits = useMemo(() => search(query), [query]);
  const searching = query.trim().length > 0;

  return (
    <section id="cardapio" aria-labelledby="cardapio-title" className="relative">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <p className="text-xs font-extrabold tracking-[0.22em] text-tomato uppercase">Cardápio completo</p>
        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="cardapio-title" className="max-w-2xl font-display-tight text-4xl leading-[1.02] font-semibold text-balance md:text-6xl">
            Escolha, personalize e <em className="text-wine">peça em minutos.</em>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            {products.length} produtos em {categories.length} categorias. Toque em um item para escolher sabores, quantidades e observações.
            <span className="mt-1 block text-[13px]">Fotos de pizzas e esfihas são ilustrativas.</span>
          </p>
        </div>
      </div>

      <CategoryBar query={query} setQuery={setQuery} />

      <div id="cardapio-lista" className="mx-auto max-w-7xl scroll-mt-40 px-4 pb-10 md:px-8">
        {searching ? (
          <div className="pt-10" aria-live="polite">
            <p className="text-sm font-semibold text-muted">
              {hits.length ? `${hits.length} ${hits.length === 1 ? 'resultado' : 'resultados'} para “${query}”` : `Nenhum resultado para “${query}”.`}
            </p>
            {hits.length === 0 && (
              <button type="button" onClick={() => setQuery('')} className="mt-4 h-11 rounded-full bg-ink px-5 font-bold text-cream">
                Ver cardápio completo
              </button>
            )}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hits.map((h, i) =>
                h.product.kind === 'drink' ? (
                  <div key={h.product.id} className="max-w-[260px]">
                    <DrinkCard product={h.product} index={i} />
                  </div>
                ) : (
                  <ProductCard key={h.product.id} product={h.product} matched={h.matched} index={i} />
                ),
              )}
            </div>
          </div>
        ) : (
          categories.map((c) => {
            const list = productsByCategory(c.id);
            const copy = categoryCopy[c.slug];
            return (
              <section key={c.id} id={`cat-${c.slug}`} data-cat={c.id} className="scroll-mt-40 pt-14 md:pt-20 lg:grid lg:grid-cols-[minmax(260px,320px)_1fr] lg:gap-12" aria-labelledby={`h-${c.slug}`}>
                <header className="mb-6 grid items-end gap-5 md:mb-8 md:grid-cols-[1fr_auto] lg:sticky lg:top-44 lg:mb-0 lg:flex lg:flex-col lg:items-start lg:self-start">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <Img name={c.banner} variant="banner" sizes="(min-width: 1024px) 320px, 96px" alt="" wrapperClassName="hidden size-20 shrink-0 rounded-[22px] sm:block md:size-24 lg:aspect-[4/3] lg:h-auto lg:w-full lg:rounded-[28px]" />
                    <div>
                      <p className="text-xs font-extrabold tracking-[0.2em] text-basil uppercase">{copy?.kicker}</p>
                      <h3 id={`h-${c.slug}`} className="mt-1 font-display-tight text-3xl font-semibold md:text-[44px]">
                        {categoryTitle(c)}
                      </h3>
                      <p className="mt-1 max-w-xl text-[15px] text-muted">{copy?.blurb}</p>
                    </div>
                  </div>
                  <p className="tabular text-sm font-semibold text-muted">
                    {list.length} {list.length === 1 ? 'item' : 'itens'}
                  </p>
                </header>
                {c.kind === 'drink' ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-4">
                    {list.map((p, i) => (
                      <DrinkCard key={p.id} product={p} index={i} />
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
                    {list.map((p, i) => (
                      <ProductCard key={p.id} product={p} index={i} />
                    ))}
                  </div>
                )}
              </section>
            );
          })
        )}
      </div>
    </section>
  );
}
