import { AnimatePresence, motion } from 'framer-motion';
import { Check, Search, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { getCategory, getProduct } from '../data/catalog';
import type { Option, OptionGroup, Product, Selections } from '../data/types';
import { useCart } from '../hooks/useCart';
import { useUI } from '../hooks/useUI';
import { formatMoney } from '../utils/money';
import { groupSelectedCount, unitPrice, validateSelections } from '../utils/pricing';
import { Img } from './Img';
import { PizzaDiagram } from './PizzaDiagram';
import { QuantityStepper } from './QuantityStepper';
import { Sheet } from './Sheet';

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export function ProductModal() {
  const { productModal, closeProduct } = useUI();
  const product = productModal ? getProduct(productModal.productId) : undefined;
  return (
    <Sheet open={!!product} onClose={closeProduct} maxWidth="720px" title={product?.name} hideTitle>
      {product && productModal && <ProductForm key={`${product.id}-${productModal.editKey ?? 'new'}`} product={product} />}
    </Sheet>
  );
}

function ProductForm({ product }: { product: Product }) {
  const { productModal, closeProduct, toast, setCartOpen } = useUI();
  const { add, replace } = useCart();
  const editing = Boolean(productModal?.editKey);
  const [selections, setSelections] = useState<Selections>(productModal?.initialSelections ?? {});
  const [quantity, setQuantity] = useState(productModal?.initialQuantity ?? 1);
  const [note, setNote] = useState(productModal?.initialNote ?? '');
  const [showErrors, setShowErrors] = useState(false);
  const [shake, setShake] = useState(0);
  const groupRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const issues = useMemo(() => validateSelections(product, selections), [product, selections]);
  const unit = unitPrice(product, selections);
  const total = unit * quantity;
  const category = getCategory(product.categoryId);

  const setGroup = (group: OptionGroup, update: (prev: Record<string, number>) => Record<string, number>) => {
    setSelections((s) => {
      const copy = { ...s };
      const next = update(s[group.id] ?? {});
      const clean = Object.fromEntries(Object.entries(next).filter(([, q]) => q > 0));
      if (Object.keys(clean).length) copy[group.id] = clean;
      else delete copy[group.id];
      return copy;
    });
  };

  const submit = () => {
    if (issues.length) {
      setShowErrors(true);
      setShake((n) => n + 1);
      const first = groupRefs.current[issues[0].groupId];
      first?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (editing && productModal?.editKey) {
      replace(productModal.editKey, product.id, selections, quantity, note.trim());
      toast('Item atualizado', product.name);
    } else {
      add(product.id, selections, quantity, note.trim());
      toast('Adicionado ao carrinho', `${quantity}x ${product.name}`);
    }
    closeProduct();
    if (editing) setCartOpen(true);
  };

  return (
    <>
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {/* Capa */}
        <div className="relative">
          {product.image ? (
            <Img
              name={product.image}
              variant={product.kind === 'drink' ? 'drink' : 'product'}
              sizes="(min-width: 768px) 720px, 100vw"
              alt={product.name}
              wrapperClassName={`aspect-[16/9] w-full md:aspect-[2/1] ${product.kind === 'drink' ? 'bg-white' : ''}`}
              className={product.kind === 'drink' ? 'object-contain!' : ''}
            />
          ) : (
            <div className="aspect-[3/1] bg-sand" />
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />
          {product.image && product.kind !== 'drink' && (
            <span className="absolute top-4 left-4 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-semibold text-cream">Foto ilustrativa</span>
          )}
          <button
            type="button"
            onClick={closeProduct}
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-paper text-ink shadow-card transition hover:bg-paper"
            aria-label="Fechar"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="relative -mt-6 px-5 pb-6 md:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-tomato uppercase">{category?.name}</p>
          <h3 className="mt-1.5 font-display-tight text-[30px] leading-tight font-semibold md:text-4xl">{product.name}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {product.tag && <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-wine-deep">{product.tag}</span>}
            {product.promotion && <span className="rounded-full bg-tomato px-3 py-1 text-xs font-bold text-white">Promoção</span>}
          </div>
          {product.description && <p className="mt-3 text-[15px] leading-relaxed text-muted">{product.description}</p>}
          {product.basePrice > 0 && <p className="mt-3 font-display-tight text-2xl font-semibold text-ink">{formatMoney(product.basePrice)}</p>}

          {product.groups.map((group) => (
            <section
              key={group.id}
              ref={(el) => {
                groupRefs.current[group.id] = el;
              }}
              className="mt-7 scroll-mt-4"
              aria-labelledby={`g-${group.id}`}
            >
              <GroupBlock
                product={product}
                group={group}
                value={selections[group.id] ?? {}}
                onChange={(update) => setGroup(group, update)}
                error={showErrors ? issues.find((i) => i.groupId === group.id)?.message : undefined}
                shake={shake}
              />
            </section>
          ))}

          <div className="mt-8">
            <label htmlFor="obs" className="text-[15px] font-bold text-ink">
              Alguma observação?
              <span className="ml-2 text-sm font-medium text-muted">opcional</span>
            </label>
            <textarea
              id="obs"
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 140))}
              rows={2}
              placeholder="Ex.: sem cebola, bem assada…"
              className="mt-2 w-full resize-none rounded-2xl border border-line bg-cream px-4 py-3 text-[15px] placeholder:text-muted/70 focus:border-gold focus:ring-4 focus:ring-gold/20 focus:outline-none"
            />
            <p className="mt-1 text-right text-xs text-muted tabular">{note.length}/140</p>
          </div>
        </div>
      </div>

      {/* Rodapé fixo */}
      <div className="shrink-0 border-t border-line bg-paper px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:px-8 md:pb-5">
        <AnimatePresence>
          {showErrors && issues.length > 0 && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-2 text-center text-sm font-semibold text-tomato"
              role="alert"
            >
              {issues[0].message}
            </motion.p>
          )}
        </AnimatePresence>
        <div className="flex items-center gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} min={1} max={99} label="quantidade" />
          <motion.button
            key={shake}
            type="button"
            onClick={submit}
            animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
            transition={{ duration: 0.4 }}
            className={`flex h-[52px] flex-1 items-center justify-between gap-3 rounded-full px-6 text-[16px] font-bold text-white transition ${
              issues.length ? 'bg-ink/80 hover:bg-ink' : 'bg-tomato shadow-[0_12px_28px_-12px_rgb(200_52_31)] hover:bg-wine'
            }`}
          >
            <span>{editing ? 'Salvar' : 'Adicionar'}</span>
            <span className="tabular">{formatMoney(total)}</span>
          </motion.button>
        </div>
      </div>
    </>
  );
}

interface GroupProps {
  product: Product;
  group: OptionGroup;
  value: Record<string, number>;
  onChange: (update: (prev: Record<string, number>) => Record<string, number>) => void;
  error?: string;
  shake: number;
}

function GroupBlock({ product, group, value, onChange, error, shake }: GroupProps) {
  const [query, setQuery] = useState('');
  const count = groupSelectedCount({ [group.id]: value }, group.id);
  const isSingle = group.max === 1;
  const isPizzaMulti = group.pricing === 'highest' && group.max > 1;
  const isQuantity = !isSingle && !group.uniqueChoice;
  const complete = count >= group.min;

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return group.options;
    return group.options.filter((o) => normalize(`${o.name} ${o.description}`).includes(q));
  }, [group.options, query]);

  const chosenNames = group.options.filter((o) => value[o.id]).map((o) => o.name.replace(/^1\/[23]\s+/, ''));

  const subtitle = isSingle
    ? 'Escolha 1 sabor'
    : isPizzaMulti
      ? `Escolha ${group.min} sabores · cobrado pelo de maior valor`
      : `Escolha de ${group.min} até ${group.max} unidades`;

  const toggle = (o: Option) => {
    if (isSingle) {
      onChange(() => ({ [o.id]: 1 }));
      return;
    }
    onChange((prev) => {
      if (prev[o.id]) {
        const next = { ...prev };
        delete next[o.id];
        return next;
      }
      const total = Object.values(prev).reduce((n, q) => n + q, 0);
      return total < group.max ? { ...prev, [o.id]: 1 } : prev;
    });
  };

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-5 flex items-center gap-3 bg-paper px-5 py-3 md:-mx-8 md:px-8">
        {isPizzaMulti && <PizzaDiagram slots={group.max} filled={chosenNames} size={56} />}
        <div className="min-w-0 flex-1">
          <h4 id={`g-${group.id}`} className="text-[17px] font-bold text-ink">
            {product.kind === 'esfiha' ? 'Escolha suas esfihas' : group.name}
          </h4>
          <p className="text-[13px] text-muted">{subtitle}</p>
        </div>
        <motion.span
          key={error ? shake : 'ok'}
          animate={error ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
          className={`tabular shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
            complete ? 'bg-basil-soft text-basil' : error ? 'bg-tomato text-white' : 'bg-ink text-cream'
          }`}
        >
          {complete ? (
            <span className="flex items-center gap-1">
              <Check className="size-3.5" aria-hidden="true" />
              {isQuantity ? `${count}/${group.max}` : 'OK'}
            </span>
          ) : isQuantity ? (
            `${count}/${group.max}`
          ) : (
            `Obrigatório ${count}/${group.min}`
          )}
        </motion.span>
      </div>

      {isPizzaMulti && chosenNames.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {group.options
            .filter((o) => value[o.id])
            .map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => toggle(o)}
                className="flex items-center gap-1 rounded-full bg-wine px-3 py-1.5 text-xs font-bold text-cream"
                aria-label={`Remover ${o.name}`}
              >
                {o.name} <X className="size-3.5" aria-hidden="true" />
              </button>
            ))}
        </div>
      )}

      {error && (
        <p className="mt-2 rounded-xl bg-tomato-soft px-3 py-2 text-sm font-semibold text-tomato" role="alert">
          {error}
        </p>
      )}

      {group.options.length > 10 && (
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Buscar entre ${group.options.length} ${product.kind === 'esfiha' ? 'sabores' : 'sabores'}`}
            aria-label="Buscar sabor"
            className="h-12 w-full rounded-full border border-line bg-cream pr-4 pl-11 text-[15px] placeholder:text-muted/70 focus:border-gold focus:ring-4 focus:ring-gold/20 focus:outline-none"
          />
        </div>
      )}

      <ul className="mt-3 divide-y divide-line/70 overflow-hidden rounded-2xl border border-line bg-paper" role={isSingle ? 'radiogroup' : 'group'} aria-labelledby={`g-${group.id}`}>
        {filtered.map((o) => {
          const qty = value[o.id] ?? 0;
          const selected = qty > 0;
          const disabled = !selected && !isSingle && !isQuantity && count >= group.max;
          if (isQuantity) {
            return (
              <li key={o.id} className={`flex items-center gap-3 px-4 py-3 transition ${selected ? 'bg-gold-soft/50' : ''}`}>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold text-ink">{o.name}</p>
                  {o.description && <p className="text-[13px] leading-snug text-muted">{o.description}</p>}
                  <p className="tabular mt-0.5 text-[13px] font-bold text-wine">{formatMoney(o.price)}</p>
                </div>
                <QuantityStepper
                  size="sm"
                  value={qty}
                  label={o.name}
                  max={group.max}
                  canIncrement={count < group.max}
                  onChange={() => undefined}
                  onStep={(delta) =>
                    onChange((prev) => {
                      const total = Object.values(prev).reduce((n, q) => n + q, 0);
                      const current = prev[o.id] ?? 0;
                      if (delta > 0 && total >= group.max) return prev;
                      const nextQty = Math.max(0, current + delta);
                      const next = { ...prev, [o.id]: nextQty };
                      if (nextQty === 0) delete next[o.id];
                      return next;
                    })
                  }
                />
              </li>
            );
          }
          return (
            <li key={o.id}>
              <button
                type="button"
                role={isSingle ? 'radio' : 'checkbox'}
                aria-checked={selected}
                aria-disabled={disabled}
                onClick={() => toggle(o)}
                className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition ${
                  selected ? 'bg-gold-soft/60' : disabled ? 'opacity-45' : 'hover:bg-cream'
                }`}
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center border-2 transition ${isSingle ? 'rounded-full' : 'rounded-md'} ${
                    selected ? 'border-wine bg-wine text-cream' : 'border-ink/25 bg-paper'
                  }`}
                  aria-hidden="true"
                >
                  {selected && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold text-ink">{o.name}</span>
                  {o.description && <span className="block text-[13px] leading-snug text-muted">{o.description}</span>}
                </span>
                <span className="tabular shrink-0 text-[14px] font-bold text-wine">{formatMoney(o.price)}</span>
              </button>
            </li>
          );
        })}
        {filtered.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">Nenhum sabor encontrado para “{query}”.</li>}
      </ul>
    </div>
  );
}
