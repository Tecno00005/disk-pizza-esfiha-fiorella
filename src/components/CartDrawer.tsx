import { AnimatePresence, motion } from 'framer-motion';
import { Bike, Pencil, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { store } from '../config/store';
import { getProduct } from '../data/catalog';
import { useCart } from '../hooks/useCart';
import { useUI } from '../hooks/useUI';
import { describeItem } from '../services/order';
import { formatMoney } from '../utils/money';
import { Img } from './Img';
import { ClosedNotice } from './ClosedNotice';
import { QuantityStepper } from './QuantityStepper';
import { Sheet } from './Sheet';

export function CartDrawer() {
  const { cartOpen, setCartOpen, setCheckoutOpen, openProduct } = useUI();
  const { items, totals, setQuantity, remove, clear } = useCart();
  const [confirmClear, setConfirmClear] = useState(false);
  const minimumOk = totals.subtotal >= store.minimumOrder;

  const goCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <Sheet open={cartOpen} onClose={() => setCartOpen(false)} placement="right" title="Seu pedido" className="md:w-[460px]">
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
          <div className="grid size-24 place-items-center rounded-full bg-sand">
            <ShoppingBag className="size-10 text-wine" aria-hidden="true" />
          </div>
          <h3 className="mt-6 font-display-tight text-2xl font-semibold">Seu carrinho está vazio</h3>
          <p className="mt-2 max-w-xs text-muted">Escolha uma pizza, monte suas esfihas ou adicione uma bebida gelada.</p>
          <button
            type="button"
            onClick={() => {
              setCartOpen(false);
              window.setTimeout(() => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' }), 80);
            }}
            className="mt-8 h-12 rounded-full bg-tomato px-7 font-bold text-white transition hover:bg-wine"
          >
            Ver cardápio
          </button>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 md:px-7">
            <p className="mb-3 flex items-center gap-2 text-sm text-muted">
              <Bike className="size-4" aria-hidden="true" /> Entrega em {store.delivery.city} · ~{store.estimatedDeliveryMinutes} min
            </p>
            <ul className="space-y-3">
              <AnimatePresence initial={false}>
                {items.map((item) => {
                  const line = describeItem(item);
                  const product = getProduct(item.productId);
                  if (!line || !product) return null;
                  return (
                    <motion.li
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40, height: 0, marginTop: 0 }}
                      className="overflow-hidden rounded-2xl border border-line bg-paper p-3"
                    >
                      <div className="flex gap-3">
                        {product.image && (
                          <Img
                            name={product.image}
                            variant={product.kind === 'drink' ? 'drink' : 'product'}
                            sizes="72px"
                            alt=""
                            wrapperClassName="size-[72px] shrink-0 rounded-xl bg-white"
                            className={product.kind === 'drink' ? 'object-contain!' : ''}
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[15px] leading-snug font-bold">{line.name}</h3>
                            <p className="tabular shrink-0 text-[15px] font-bold">{formatMoney(line.total)}</p>
                          </div>
                          {line.details.length > 0 && (
                            <ul className="mt-1 space-y-0.5 text-[13px] leading-snug text-muted">
                              {line.details.map((d, i) => (
                                <li key={i}>
                                  {d.qty ? `${d.qty}x ` : ''}
                                  {d.label}
                                  {d.price !== undefined && d.price > 0 && <span className="tabular"> · {formatMoney(d.price)}</span>}
                                </li>
                              ))}
                              {line.pricingNote && <li className="italic">{line.pricingNote}</li>}
                            </ul>
                          )}
                          {line.note && <p className="mt-1 text-[13px] text-ink-soft">“{line.note}”</p>}
                          {line.quantity > 1 && <p className="tabular mt-1 text-xs text-muted">{formatMoney(line.unitPrice)} cada</p>}
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <QuantityStepper size="sm" value={item.quantity} min={1} label={`quantidade de ${line.name}`} onChange={(v) => setQuantity(item.key, v)} />
                        <div className="flex items-center gap-1">
                          {product.groups.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                openProduct({
                                  productId: product.id,
                                  editKey: item.key,
                                  initialSelections: item.selections,
                                  initialQuantity: item.quantity,
                                  initialNote: item.note,
                                })
                              }
                              className="flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink-soft transition hover:bg-sand"
                            >
                              <Pencil className="size-4" aria-hidden="true" /> Editar
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => remove(item.key)}
                            className="grid size-9 place-items-center rounded-full text-tomato transition hover:bg-tomato-soft"
                            aria-label={`Remover ${line.name}`}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>

            <div className="mt-4 text-center">
              {confirmClear ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-tomato-soft p-1 pl-4 text-sm">
                  <span className="font-semibold text-tomato">Remover todos os itens?</span>
                  <button type="button" onClick={() => setConfirmClear(false)} className="h-8 rounded-full px-3 font-semibold text-ink-soft hover:bg-paper">
                    Não
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      setConfirmClear(false);
                    }}
                    className="h-8 rounded-full bg-tomato px-3 font-bold text-white"
                  >
                    Sim, limpar
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => setConfirmClear(true)} className="text-sm font-semibold text-muted underline-offset-4 hover:text-tomato hover:underline">
                  Limpar carrinho
                </button>
              )}
            </div>
          </div>

          <div className="shrink-0 border-t border-line bg-paper px-5 pt-4 pb-[max(16px,env(safe-area-inset-bottom))] md:px-7">
            <ClosedNotice className="mb-3" />
            <dl className="space-y-1.5 text-[15px]">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tabular font-semibold">{formatMoney(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Taxa de entrega</dt>
                <dd className="tabular font-semibold">{formatMoney(totals.deliveryFee)}</dd>
              </div>
              <div className="flex justify-between border-t border-dashed border-line pt-2 text-lg">
                <dt className="font-bold">Total</dt>
                <dd className="tabular font-display-tight text-2xl font-semibold">{formatMoney(totals.total)}</dd>
              </div>
            </dl>
            {!minimumOk && <p className="mt-2 text-sm font-semibold text-tomato">Pedido mínimo de {formatMoney(store.minimumOrder)}.</p>}
            <button
              type="button"
              onClick={goCheckout}
              disabled={!minimumOk}
              className="mt-4 h-14 w-full rounded-full bg-tomato text-[17px] font-bold text-white shadow-[0_14px_30px_-14px_rgb(200_52_31)] transition hover:bg-wine disabled:opacity-50"
            >
              Finalizar pedido
            </button>
          </div>
        </>
      )}
    </Sheet>
  );
}
