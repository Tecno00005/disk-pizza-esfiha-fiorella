import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { Product } from '../data/types';
import { useCart } from '../hooks/useCart';
import { useUI } from '../hooks/useUI';
import { formatMoney } from '../utils/money';
import { fromPrice } from '../utils/pricing';
import { Img } from './Img';

function flavorsLabel(p: Product) {
  const g = p.groups[0];
  if (!g) return null;
  if (p.kind === 'esfiha') return `${g.options.length} sabores`;
  if (g.pricing === 'highest' && g.max > 1) return `${g.max} sabores · ${g.options.length} opções`;
  return `${g.options.length} sabores`;
}

export function ProductCard({ product, matched, index = 0 }: { product: Product; matched?: string[]; index?: number }) {
  const { openProduct } = useUI();
  const price = fromPrice(product);
  const hasOptions = product.groups.length > 0;
  const label = flavorsLabel(product);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: Math.min(index, 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => openProduct({ productId: product.id })}
        className="flex h-full w-full items-stretch gap-4 overflow-hidden rounded-[26px] bg-paper p-3 text-left shadow-card ring-1 ring-line/60 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:flex-col sm:gap-0 sm:p-0"
        aria-label={`${product.name}, a partir de ${formatMoney(price)}`}
      >
        <div className="relative w-[118px] shrink-0 sm:w-full">
          {product.image && (
            <Img
              name={product.image}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 118px"
              alt={product.name}
              wrapperClassName="aspect-square h-full w-full rounded-[18px] sm:aspect-[4/3] sm:rounded-none sm:rounded-t-[26px]"
              className="group-hover:scale-[1.05]"
            />
          )}
          {product.tag && (
            <span className="absolute top-2 left-2 rounded-full bg-paper/95 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-wine-deep shadow-sm backdrop-blur sm:top-4 sm:left-4 sm:text-xs">
              {product.tag}
            </span>
          )}
          {product.promotion && <span className="absolute top-2 right-2 rounded-full bg-tomato px-2.5 py-1 text-[11px] font-extrabold text-white">Promoção</span>}
        </div>
        <div className="flex min-w-0 flex-1 flex-col py-1 pr-1 sm:p-5 sm:pt-4">
          {label && <p className="text-[11px] font-extrabold tracking-[0.14em] text-basil uppercase">{label}</p>}
          <h3 className="mt-1 font-display-tight text-[19px] leading-tight font-semibold text-ink sm:text-[22px]">{product.name}</h3>
          {product.description && <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-muted">{product.description}</p>}
          {matched && matched.length > 0 && (
            <p className="mt-1.5 line-clamp-2 text-[13px] font-semibold text-wine">Sabores: {matched.slice(0, 4).join(', ')}{matched.length > 4 ? '…' : ''}</p>
          )}
          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <p className="leading-none">
              {hasOptions && <span className="block text-[11px] font-semibold text-muted">a partir de</span>}
              <span className="tabular font-display-tight text-[22px] font-semibold text-ink">{formatMoney(price)}</span>
            </p>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tomato text-white shadow-[0_8px_18px_-8px_rgb(200_52_31)] transition duration-300 group-hover:rotate-90 group-hover:bg-wine">
              <Plus className="size-5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function DrinkCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add, items, setQuantity } = useCart();
  const { toast } = useUI();
  const inCart = items.find((i) => i.productId === product.id && !i.note && Object.keys(i.selections).length === 0);
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.04 }}
      className="flex flex-col overflow-hidden rounded-[22px] bg-paper ring-1 ring-line/70 transition hover:shadow-card"
    >
      {product.image && (
        <Img name={product.image} variant="drink" alt={product.name} wrapperClassName="aspect-square w-full bg-white" className="object-contain! p-3" />
      )}
      <div className="flex flex-1 flex-col p-3.5 pt-2">
        <h3 className="text-[15px] leading-tight font-bold">{product.name}</h3>
        <p className="text-[13px] text-muted">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="tabular font-display-tight text-lg font-semibold">{formatMoney(product.basePrice)}</span>
          {inCart ? (
            <div className="flex items-center rounded-full bg-sand p-0.5">
              <button
                type="button"
                className="grid size-8 place-items-center rounded-full text-lg font-bold"
                onClick={() => setQuantity(inCart.key, inCart.quantity - 1)}
                aria-label={`Remover uma unidade de ${product.name}`}
              >
                −
              </button>
              <span className="tabular min-w-5 text-center text-sm font-bold" aria-live="polite">
                {inCart.quantity}
              </span>
              <button
                type="button"
                className="grid size-8 place-items-center rounded-full bg-paper text-lg font-bold shadow-sm"
                onClick={() => setQuantity(inCart.key, inCart.quantity + 1)}
                aria-label={`Adicionar mais uma unidade de ${product.name}`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                add(product.id, {}, 1, '');
                toast('Adicionado ao carrinho', `1x ${product.name}`);
              }}
              className="grid size-9 place-items-center rounded-full bg-tomato text-white transition hover:bg-wine"
              aria-label={`Adicionar ${product.name}`}
            >
              <Plus className="size-4" />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
