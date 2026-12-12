import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Banknote, Bike, Check, ChevronRight, CreditCard, QrCode, Store as StoreIcon, Wallet } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { store, type PaymentMethodId } from '../config/store';
import { useCart } from '../hooks/useCart';
import { useStoreStatus } from '../hooks/useStoreStatus';
import { ordersAllowed } from '../utils/hours';
import { ClosedNotice } from './ClosedNotice';
import { useUI } from '../hooks/useUI';
import {
  buildWhatsAppMessage,
  computeTotals,
  createOrder,
  describeItem,
  paymentLabel,
  whatsappUrl,
  type CustomerInfo,
  type DeliveryInfo,
  type Order,
  type PaymentInfo,
} from '../services/order';
import { formatMoney, parseMoney } from '../utils/money';
import { maskCep, maskPhone, validateCustomer, validateDelivery, validatePayment, type Errors } from '../utils/validation';
import { OrderSuccess } from './OrderSuccess';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Sheet } from './Sheet';

const STEPS = ['Seus dados', 'Entrega', 'Pagamento', 'Revisão'] as const;
const DRAFT_KEY = 'fiorella:checkout-draft';
const PROFILE_KEY = 'fiorella:profile';
export const LAST_ORDER_KEY = 'fiorella:last-order';

const emptyDelivery: DeliveryInfo = {
  method: 'delivery',
  zipcode: '',
  street: '',
  number: '',
  neighborhood: '',
  complement: '',
  reference: '',
  courierNote: '',
};

interface Draft {
  customer: CustomerInfo;
  delivery: DeliveryInfo;
  payment: PaymentInfo;
  remember: boolean;
}

function loadDraft(): Draft {
  const base: Draft = {
    customer: { name: '', phone: '' },
    delivery: { ...emptyDelivery },
    payment: { method: '', needsChange: false, changeFor: null },
    remember: false,
  };
  try {
    const profile = localStorage.getItem(PROFILE_KEY);
    if (profile) {
      const p = JSON.parse(profile) as Partial<Draft>;
      Object.assign(base.customer, p.customer);
      Object.assign(base.delivery, p.delivery, { method: 'delivery' });
      base.remember = true;
    }
    const draft = sessionStorage.getItem(DRAFT_KEY);
    if (draft) {
      const d = JSON.parse(draft) as Partial<Draft>;
      Object.assign(base.customer, d.customer);
      Object.assign(base.delivery, d.delivery);
      Object.assign(base.payment, d.payment);
      if (typeof d.remember === 'boolean') base.remember = d.remember;
    }
  } catch {
    /* ignora dados corrompidos */
  }
  if (!store.pickupEnabled) base.delivery.method = 'delivery';
  return base;
}

const paymentIcons: Record<PaymentMethodId, ReactNode> = {
  dinheiro: <Banknote className="size-5" aria-hidden="true" />,
  pix: <QrCode className="size-5" aria-hidden="true" />,
  debito: <CreditCard className="size-5" aria-hidden="true" />,
  credito: <Wallet className="size-5" aria-hidden="true" />,
};

export function Checkout() {
  const { checkoutOpen, setCheckoutOpen } = useUI();
  const [order, setOrder] = useState<Order | null>(null);
  const close = () => {
    setCheckoutOpen(false);
    window.setTimeout(() => setOrder(null), 400);
  };
  return (
    <Sheet open={checkoutOpen} onClose={close} maxWidth="1040px" title={order ? 'Pedido pronto!' : 'Finalizar pedido'}>
      {order ? <OrderSuccess order={order} onDone={close} /> : <CheckoutFlow onComplete={setOrder} />}
    </Sheet>
  );
}

function CheckoutFlow({ onComplete }: { onComplete: (o: Order) => void }) {
  const { items, clear } = useCart();
  const status = useStoreStatus();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [draft, setDraft] = useState<Draft>(loadDraft);
  const [touched, setTouched] = useState<Record<number, boolean>>({});
  const [changeText, setChangeText] = useState(draft.payment.changeFor ? (draft.payment.changeFor / 100).toFixed(2).replace('.', ',') : '');
  const [sending, setSending] = useState(false);

  const totals = useMemo(() => computeTotals(items, draft.delivery), [items, draft.delivery]);
  const neighborhoods = store.delivery.neighborhoods;

  const errors = {
    0: validateCustomer(draft.customer),
    1: validateDelivery(draft.delivery, neighborhoods),
    2: validatePayment(draft.payment, totals.total),
  } as Record<number, Errors<CustomerInfo> | Errors<DeliveryInfo> | Errors<PaymentInfo>>;

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* noop */
    }
  }, [draft]);

  const go = (next: number) => {
    if (next > step) {
      for (let s = step; s < next; s++) {
        if (Object.keys(errors[s] ?? {}).length) {
          setTouched((t) => ({ ...t, [s]: true }));
          setDir(1);
          setStep(s);
          window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 80);
          return;
        }
      }
    }
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const setCustomer = (patch: Partial<CustomerInfo>) => setDraft((d) => ({ ...d, customer: { ...d.customer, ...patch } }));
  const setDelivery = (patch: Partial<DeliveryInfo>) => setDraft((d) => ({ ...d, delivery: { ...d.delivery, ...patch } }));
  const setPayment = (patch: Partial<PaymentInfo>) => setDraft((d) => ({ ...d, payment: { ...d.payment, ...patch } }));

  const blocked = store.blockOrdersWhenClosed && !status.open;

  const confirm = () => {
    // Confere o horário no momento do clique (o status na tela é atualizado a cada minuto).
    if (!ordersAllowed()) return;
    for (const s of [0, 1, 2]) {
      if (Object.keys(errors[s]).length) {
        go(s);
        setTouched((t) => ({ ...t, [s]: true }));
        return;
      }
    }
    if (blocked || items.length === 0) return;
    setSending(true);
    const created = createOrder(items, draft.customer, draft.delivery, draft.payment);
    const url = whatsappUrl(buildWhatsAppMessage(created));
    // Abre o WhatsApp (o cliente ainda precisa tocar em "Enviar" na conversa)
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url;
    try {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(created));
      if (draft.remember) localStorage.setItem(PROFILE_KEY, JSON.stringify({ customer: draft.customer, delivery: draft.delivery }));
      else localStorage.removeItem(PROFILE_KEY);
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* noop */
    }
    clear();
    onComplete(created);
  };

  if (items.length === 0) {
    return (
      <div className="px-6 py-16 text-center">
        <p className="text-muted">Seu carrinho está vazio. Adicione itens para finalizar o pedido.</p>
      </div>
    );
  }

  const show = (s: number) => Boolean(touched[s]);
  const e0 = (show(0) ? errors[0] : {}) as Errors<CustomerInfo>;
  const e1 = (show(1) ? errors[1] : {}) as Errors<DeliveryInfo>;
  const e2 = (show(2) ? errors[2] : {}) as Errors<PaymentInfo>;

  return (
    <div className="flex min-h-0 flex-1 flex-col md:grid md:grid-cols-[1fr_360px]">
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Indicador de etapas */}
        <ol className="flex shrink-0 gap-1.5 px-5 pt-1 pb-3 md:px-7" aria-label="Etapas do pedido">
          {STEPS.map((label, i) => (
            <li key={label} className="flex-1">
              <button
                type="button"
                onClick={() => (i < step ? go(i) : i > step ? go(i) : undefined)}
                className="group w-full text-left"
                aria-current={i === step ? 'step' : undefined}
              >
                <span className={`block h-1.5 rounded-full transition-colors ${i <= step ? 'bg-tomato' : 'bg-sand'}`} />
                <span className={`mt-1.5 hidden text-xs font-bold sm:block ${i === step ? 'text-ink' : 'text-muted'}`}>
                  {i + 1}. {label}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="px-5 text-xs font-bold tracking-[0.16em] text-muted uppercase sm:hidden md:px-7">
          Etapa {step + 1} de 4 · {STEPS[step]}
        </p>

        <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pt-3 pb-6 md:px-7">
          <ClosedNotice className="mb-4" />
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -28 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 && (
                <fieldset className="space-y-4">
                  <legend className="mb-2 font-display-tight text-2xl font-semibold">Quem vai receber?</legend>
                  <Field label="Nome completo" error={e0.name} htmlFor="c-name">
                    <input
                      id="c-name"
                      autoComplete="name"
                      value={draft.customer.name}
                      onChange={(e) => setCustomer({ name: e.target.value.slice(0, 80) })}
                      aria-invalid={!!e0.name}
                      className={inputCls(!!e0.name)}
                      placeholder="Seu nome e sobrenome"
                    />
                  </Field>
                  <Field label="Telefone / WhatsApp" error={e0.phone} htmlFor="c-phone" hint="Usado pela pizzaria para falar com você sobre o pedido.">
                    <input
                      id="c-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={draft.customer.phone}
                      onChange={(e) => setCustomer({ phone: maskPhone(e.target.value) })}
                      aria-invalid={!!e0.phone}
                      className={inputCls(!!e0.phone)}
                      placeholder="(42) 99999-9999"
                    />
                  </Field>
                  <label className="flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm text-ink-soft">
                    <input
                      type="checkbox"
                      checked={draft.remember}
                      onChange={(e) => setDraft((d) => ({ ...d, remember: e.target.checked }))}
                      className="mt-0.5 size-5 accent-[var(--color-wine)]"
                    />
                    <span>
                      <strong className="block text-ink">Lembrar meus dados neste aparelho</strong>
                      Nome, telefone e endereço ficam salvos só neste navegador para o próximo pedido.
                    </span>
                  </label>
                </fieldset>
              )}

              {step === 1 && (
                <fieldset className="space-y-4">
                  <legend className="mb-2 font-display-tight text-2xl font-semibold">Onde entregamos?</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <ChoiceCard
                      selected={draft.delivery.method === 'delivery'}
                      onClick={() => setDelivery({ method: 'delivery' })}
                      icon={<Bike className="size-5" aria-hidden="true" />}
                      title="Entrega em domicílio"
                      subtitle={`${formatMoney(store.delivery.fixedFee)} · ~${store.estimatedDeliveryMinutes} min`}
                    />
                    {store.pickupEnabled ? (
                      <ChoiceCard
                        selected={draft.delivery.method === 'pickup'}
                        onClick={() => setDelivery({ method: 'pickup' })}
                        icon={<StoreIcon className="size-5" aria-hidden="true" />}
                        title="Retirar no balcão"
                        subtitle={store.address.full}
                      />
                    ) : (
                      <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted">
                        <StoreIcon className="size-5 shrink-0" aria-hidden="true" />
                        Retirada no balcão indisponível no momento.
                      </div>
                    )}
                  </div>

                  {draft.delivery.method === 'delivery' && (
                    <div className="grid grid-cols-6 gap-3">
                      <Field className="col-span-6 sm:col-span-2" label="CEP" optional error={e1.zipcode} htmlFor="d-cep">
                        <input
                          id="d-cep"
                          inputMode="numeric"
                          autoComplete="postal-code"
                          value={draft.delivery.zipcode}
                          onChange={(e) => setDelivery({ zipcode: maskCep(e.target.value) })}
                          aria-invalid={!!e1.zipcode}
                          className={inputCls(!!e1.zipcode)}
                          placeholder="00000-000"
                        />
                      </Field>
                      <Field className="col-span-6 sm:col-span-4" label="Rua" error={e1.street} htmlFor="d-street">
                        <input
                          id="d-street"
                          autoComplete="address-line1"
                          value={draft.delivery.street}
                          onChange={(e) => setDelivery({ street: e.target.value.slice(0, 120) })}
                          aria-invalid={!!e1.street}
                          className={inputCls(!!e1.street)}
                          placeholder="Nome da rua"
                        />
                      </Field>
                      <Field className="col-span-2" label="Número" error={e1.number} htmlFor="d-number">
                        <input
                          id="d-number"
                          value={draft.delivery.number}
                          onChange={(e) => setDelivery({ number: e.target.value.slice(0, 12) })}
                          aria-invalid={!!e1.number}
                          className={inputCls(!!e1.number)}
                          placeholder="151"
                        />
                      </Field>
                      <Field className="col-span-4" label="Bairro" error={e1.neighborhood} htmlFor="d-neigh">
                        {neighborhoods.length ? (
                          <select
                            id="d-neigh"
                            value={draft.delivery.neighborhood}
                            onChange={(e) => setDelivery({ neighborhood: e.target.value })}
                            aria-invalid={!!e1.neighborhood}
                            className={inputCls(!!e1.neighborhood)}
                          >
                            <option value="">Selecione</option>
                            {neighborhoods.map((n) => (
                              <option key={n.name} value={n.name}>
                                {n.name} — {formatMoney(n.fee)}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id="d-neigh"
                            value={draft.delivery.neighborhood}
                            onChange={(e) => setDelivery({ neighborhood: e.target.value.slice(0, 60) })}
                            aria-invalid={!!e1.neighborhood}
                            className={inputCls(!!e1.neighborhood)}
                            placeholder="Centro"
                          />
                        )}
                      </Field>
                      <Field className="col-span-6 sm:col-span-3" label="Complemento" optional htmlFor="d-comp">
                        <input
                          id="d-comp"
                          autoComplete="address-line2"
                          value={draft.delivery.complement}
                          onChange={(e) => setDelivery({ complement: e.target.value.slice(0, 80) })}
                          className={inputCls(false)}
                          placeholder="Apto, bloco, casa dos fundos…"
                        />
                      </Field>
                      <Field className="col-span-6 sm:col-span-3" label="Ponto de referência" optional htmlFor="d-ref">
                        <input
                          id="d-ref"
                          value={draft.delivery.reference}
                          onChange={(e) => setDelivery({ reference: e.target.value.slice(0, 80) })}
                          className={inputCls(false)}
                          placeholder="Próximo a…"
                        />
                      </Field>
                      <Field className="col-span-6" label="Observações para o entregador" optional htmlFor="d-note">
                        <textarea
                          id="d-note"
                          rows={2}
                          value={draft.delivery.courierNote}
                          onChange={(e) => setDelivery({ courierNote: e.target.value.slice(0, 160) })}
                          className={`${inputCls(false)} h-auto resize-none py-3`}
                          placeholder="Ex.: interfone com defeito, chamar no portão"
                        />
                      </Field>
                      <p className="col-span-6 text-sm text-muted">
                        Entregamos em {store.delivery.city}/{store.address.state}. Taxa de entrega: {formatMoney(store.delivery.fixedFee)}.
                      </p>
                    </div>
                  )}
                </fieldset>
              )}

              {step === 2 && (
                <fieldset className="space-y-4">
                  <legend className="mb-2 font-display-tight text-2xl font-semibold">Como prefere pagar?</legend>
                  <p className="-mt-2 text-sm text-muted">O pagamento é feito na entrega ou por Pix. Nenhum dado de cartão é solicitado no site.</p>
                  {e2.method && (
                    <p className="rounded-xl bg-tomato-soft px-3 py-2 text-sm font-semibold text-tomato" role="alert">
                      {e2.method}
                    </p>
                  )}
                  <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Forma de pagamento">
                    {store.paymentMethods.map((m) => (
                      <ChoiceCard
                        key={m.id}
                        role="radio"
                        selected={draft.payment.method === m.id}
                        onClick={() => setPayment({ method: m.id })}
                        icon={paymentIcons[m.id]}
                        title={m.label}
                        subtitle={m.description}
                      />
                    ))}
                  </div>
                  {draft.payment.method === 'dinheiro' && (
                    <div className="rounded-2xl bg-cream p-4">
                      <p className="text-[15px] font-bold">Precisa de troco?</p>
                      <div className="mt-2 flex gap-2">
                        {[false, true].map((v) => (
                          <button
                            key={String(v)}
                            type="button"
                            onClick={() => setPayment({ needsChange: v })}
                            className={`h-10 rounded-full px-4 text-sm font-bold transition ${
                              draft.payment.needsChange === v ? 'bg-ink text-cream' : 'bg-paper text-ink ring-1 ring-line'
                            }`}
                          >
                            {v ? 'Sim' : 'Não'}
                          </button>
                        ))}
                      </div>
                      {draft.payment.needsChange && (
                        <Field className="mt-3" label="Troco para quanto?" error={e2.changeFor} htmlFor="p-change" hint={`Total do pedido: ${formatMoney(totals.total)}`}>
                          <input
                            id="p-change"
                            inputMode="decimal"
                            value={changeText}
                            onChange={(e) => {
                              setChangeText(e.target.value);
                              setPayment({ changeFor: parseMoney(e.target.value) });
                            }}
                            aria-invalid={!!e2.changeFor}
                            className={inputCls(!!e2.changeFor)}
                            placeholder="Ex.: 100,00"
                          />
                        </Field>
                      )}
                    </div>
                  )}
                  {draft.payment.method === 'pix' && (
                    <p className="rounded-2xl bg-basil-soft p-4 text-sm text-basil">
                      Depois de confirmar, mostraremos a chave Pix e o QR Code com o valor do pedido. Envie o comprovante pelo WhatsApp.
                    </p>
                  )}
                </fieldset>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <h3 className="font-display-tight text-2xl font-semibold">Confira seu pedido</h3>
                  <ReviewBlock title="Cliente" onEdit={() => go(0)}>
                    <p>{draft.customer.name}</p>
                    <p className="text-muted">{draft.customer.phone}</p>
                  </ReviewBlock>
                  <ReviewBlock title={draft.delivery.method === 'pickup' ? 'Retirada' : 'Endereço de entrega'} onEdit={() => go(1)}>
                    {draft.delivery.method === 'pickup' ? (
                      <p>Retirada no balcão · {store.address.full}</p>
                    ) : (
                      <>
                        <p>
                          {draft.delivery.street}, {draft.delivery.number} — {draft.delivery.neighborhood}
                        </p>
                        <p className="text-muted">
                          {[draft.delivery.complement, draft.delivery.reference && `Ref.: ${draft.delivery.reference}`, draft.delivery.zipcode && `CEP ${draft.delivery.zipcode}`]
                            .filter(Boolean)
                            .join(' · ') || `${store.delivery.city}/${store.address.state}`}
                        </p>
                        {draft.delivery.courierNote && <p className="text-muted">Entregador: {draft.delivery.courierNote}</p>}
                      </>
                    )}
                  </ReviewBlock>
                  <ReviewBlock title="Pagamento" onEdit={() => go(2)}>
                    <p>{paymentLabel(draft.payment)}</p>
                    {draft.payment.method === 'dinheiro' && (
                      <p className="text-muted">{draft.payment.needsChange && draft.payment.changeFor ? `Troco para ${formatMoney(draft.payment.changeFor)}` : 'Sem troco'}</p>
                    )}
                  </ReviewBlock>
                  <div className="md:hidden">
                    <Summary />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Ações */}
        <div className="shrink-0 border-t border-line bg-paper px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:px-7 md:pb-5">
          {/* Total sempre visível no celular (no desktop está no resumo ao lado) */}
          <p className="mb-2.5 flex items-end justify-between gap-3 md:hidden">
            <span className="leading-tight">
              <span className="block text-[14px] font-bold text-ink">Total do pedido</span>
              <span className="block text-[12px] text-muted">
                Itens <span className="tabular">{formatMoney(totals.subtotal)}</span> + entrega <span className="tabular">{formatMoney(totals.deliveryFee)}</span>
              </span>
            </span>
            <strong className="tabular font-display-tight text-[22px] leading-none font-semibold text-ink">{formatMoney(totals.total)}</strong>
          </p>
          <div className="flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="grid size-[52px] shrink-0 place-items-center rounded-full bg-sand transition hover:bg-line" aria-label="Voltar">
              <ArrowLeft className="size-5" />
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={() => go(step + 1)}
              className="flex h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-bold text-cream transition hover:bg-ink-soft"
            >
              Continuar <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={confirm}
              disabled={blocked || sending}
              aria-label={`${blocked ? 'Envio liberado na abertura' : 'Confirmar pedido'}, total ${formatMoney(totals.total)}`}
              className="flex h-[52px] min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#1f8f4e] px-5 text-[16px] font-bold whitespace-nowrap text-white shadow-[0_10px_24px_-12px_#1f8f4e] transition hover:bg-[#187a42] disabled:cursor-not-allowed disabled:bg-muted disabled:shadow-none md:justify-between md:pl-6"
            >
              <span className="flex min-w-0 items-center gap-2">
                <WhatsAppIcon className="size-5 shrink-0" />
                <span className="truncate">{blocked ? 'Envio liberado na abertura' : 'Confirmar pedido'}</span>
              </span>
              <span className="tabular hidden md:inline">{formatMoney(totals.total)}</span>
            </button>
          )}
          </div>
        </div>
      </div>

      <aside className="hidden min-h-0 overflow-y-auto border-l border-line bg-cream/60 p-6 md:block" aria-label="Resumo do pedido">
        <Summary />
      </aside>
    </div>
  );

  function Summary() {
    return (
      <div>
        <h3 className="text-xs font-bold tracking-[0.16em] text-muted uppercase">Resumo do pedido</h3>
        <ul className="mt-3 space-y-3">
          {items.map((it) => {
            const line = describeItem(it);
            if (!line) return null;
            return (
              <li key={it.key} className="text-sm">
                <div className="flex justify-between gap-3">
                  <span className="font-semibold">
                    {line.quantity}x {line.name}
                  </span>
                  <span className="tabular shrink-0 font-semibold">{formatMoney(line.total)}</span>
                </div>
                {line.details.length > 0 && (
                  <p className="mt-0.5 text-[13px] leading-snug text-muted">
                    {line.details.map((d) => `${d.qty ? `${d.qty}x ` : ''}${d.label}`).join(' · ')}
                  </p>
                )}
                {line.note && <p className="text-[13px] text-ink-soft">Obs.: {line.note}</p>}
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-1.5 border-t border-dashed border-line pt-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Itens</dt>
            <dd className="tabular">{formatMoney(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Entrega</dt>
            <dd className="tabular">{draft.delivery.method === 'pickup' ? 'Grátis (retirada)' : formatMoney(totals.deliveryFee)}</dd>
          </div>
          <div className="flex justify-between pt-1 text-base">
            <dt className="font-bold">Total</dt>
            <dd className="tabular font-display-tight text-2xl font-semibold">{formatMoney(totals.total)}</dd>
          </div>
        </dl>
      </div>
    );
  }
}

const inputCls = (invalid: boolean) =>
  `h-12 w-full rounded-xl border bg-paper px-4 text-[16px] text-ink placeholder:text-muted/60 transition focus:outline-none focus:ring-4 ${
    invalid ? 'border-tomato focus:ring-tomato/15' : 'border-line focus:border-gold focus:ring-gold/20'
  }`;

function Field({
  label,
  error,
  hint,
  optional,
  htmlFor,
  className = '',
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  htmlFor: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-bold text-ink">
        {label}
        {optional && <span className="ml-1.5 font-medium text-muted">opcional</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm font-semibold text-tomato" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

function ChoiceCard({
  selected,
  onClick,
  icon,
  title,
  subtitle,
  role,
}: {
  selected: boolean;
  onClick: () => void;
  icon: ReactNode;
  title: string;
  subtitle: string;
  role?: string;
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={role ? selected : undefined}
      aria-pressed={role ? undefined : selected}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
        selected ? 'border-wine bg-gold-soft/40' : 'border-line bg-paper hover:border-ink/20'
      }`}
    >
      <span className={`grid size-10 shrink-0 place-items-center rounded-full ${selected ? 'bg-wine text-cream' : 'bg-sand text-ink'}`}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold">{title}</span>
        <span className="block text-[13px] leading-snug text-muted">{subtitle}</span>
      </span>
      {selected && <Check className="size-5 shrink-0 text-wine" aria-hidden="true" />}
    </button>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-paper p-4 text-[15px]">
      <div className="mb-1 flex items-center justify-between">
        <h4 className="text-xs font-bold tracking-[0.16em] text-muted uppercase">{title}</h4>
        <button type="button" onClick={onEdit} className="text-sm font-bold text-wine underline-offset-4 hover:underline">
          Alterar
        </button>
      </div>
      {children}
    </section>
  );
}
