import { Banknote, Bike, Clock3, MapPin, Phone } from 'lucide-react';
import { Sheet } from '../components/Sheet';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { store } from '../config/store';
import { useStoreStatus } from '../hooks/useStoreStatus';
import { useUI } from '../hooks/useUI';
import { formatMoney } from '../utils/money';

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.address.street}, ${store.address.city} - ${store.address.state}`)}`;

export function StoreInfoContent({ compact = false }: { compact?: boolean }) {
  const status = useStoreStatus();
  return (
    <div className={`grid gap-4 ${compact ? '' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
      <article className="rounded-3xl bg-paper p-6 ring-1 ring-line/70 lg:row-span-2">
        <h3 className="flex items-center gap-2 text-[17px] font-bold">
          <Clock3 className="size-5 text-tomato" aria-hidden="true" /> Horário de funcionamento
        </h3>
        <p className={`mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${status.open ? 'bg-basil-soft text-basil' : 'bg-tomato-soft text-tomato'}`}>
          <span className={`size-2 rounded-full ${status.open ? 'bg-basil' : 'bg-tomato'}`} /> {status.label}
        </p>
        <table className="mt-4 w-full text-[15px]">
          <caption className="sr-only">Horários por dia da semana</caption>
          <tbody>
            {store.openingHours.map((h) => {
              const today = h.day === status.todayIndex;
              return (
                <tr key={h.day} className={`border-b border-line/60 last:border-0 ${today ? 'font-bold text-ink' : 'text-ink-soft'}`}>
                  <th scope="row" className="py-2 text-left font-semibold">
                    {h.label}
                    {today && <span className="ml-2 rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-bold text-wine-deep">hoje</span>}
                  </th>
                  <td className="tabular py-2 text-right">{h.shifts.length ? h.shifts.map((s) => `${s.open} – ${s.close}`).join(', ') : <span className="text-muted">Fechado</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-muted">Horário de Brasília (São Paulo).</p>
      </article>

      <article className="rounded-3xl bg-paper p-6 ring-1 ring-line/70">
        <h3 className="flex items-center gap-2 text-[17px] font-bold">
          <Bike className="size-5 text-tomato" aria-hidden="true" /> Entrega
        </h3>
        <dl className="mt-3 space-y-2 text-[15px]">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Taxa de entrega</dt>
            <dd className="tabular font-bold">{formatMoney(store.delivery.fixedFee)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Tempo médio</dt>
            <dd className="font-bold">~{store.estimatedDeliveryMinutes} min</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Pedido mínimo</dt>
            <dd className="font-bold">{store.minimumOrder ? formatMoney(store.minimumOrder) : 'Sem mínimo'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Retirada no balcão</dt>
            <dd className="font-bold">{store.pickupEnabled ? 'Disponível' : 'Indisponível'}</dd>
          </div>
        </dl>
      </article>

      <article className="rounded-3xl bg-paper p-6 ring-1 ring-line/70">
        <h3 className="flex items-center gap-2 text-[17px] font-bold">
          <Banknote className="size-5 text-tomato" aria-hidden="true" /> Formas de pagamento
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {store.paymentMethods.map((m) => (
            <li key={m.id} className="rounded-full bg-sand px-3 py-1.5 text-sm font-semibold">
              {m.label}
              {m.id === 'debito' || m.id === 'credito' ? ' (maquininha)' : ''}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">Sem pagamento online: você paga na entrega ou por Pix após enviar o pedido.</p>
      </article>

      <article className={`rounded-3xl bg-ink p-6 text-cream ${compact ? '' : 'md:col-span-2 lg:col-span-2'}`}>
        <h3 className="flex items-center gap-2 text-[17px] font-bold">
          <MapPin className="size-5 text-gold" aria-hidden="true" /> Onde estamos
        </h3>
        <p className="mt-2 font-display-tight text-2xl font-semibold">{store.address.full}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={`https://wa.me/${store.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Fiorella.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f8f4e] px-5 text-sm font-bold text-white transition hover:bg-[#187a42]"
          >
            <WhatsAppIcon className="size-4" /> {store.whatsappDisplay}
          </a>
          <a href={`tel:+${store.phone}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-bold ring-1 ring-white/15 transition hover:bg-white/15">
            <Phone className="size-4" aria-hidden="true" /> {store.phoneDisplay}
          </a>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-bold ring-1 ring-white/15 transition hover:bg-white/15"
          >
            <MapPin className="size-4" aria-hidden="true" /> Ver no mapa
          </a>
        </div>
      </article>
    </div>
  );
}

export function InfoSection() {
  return (
    <section id="informacoes" className="bg-sand/60 py-20 md:py-28" aria-labelledby="info-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-xs font-extrabold tracking-[0.22em] text-tomato uppercase">Informações</p>
        <h2 id="info-title" className="mt-3 mb-10 font-display-tight text-4xl font-semibold md:text-6xl">
          Tudo o que você precisa saber.
        </h2>
        <StoreInfoContent />
      </div>
    </section>
  );
}

export function InfoSheet() {
  const { infoOpen, setInfoOpen } = useUI();
  return (
    <Sheet open={infoOpen} onClose={() => setInfoOpen(false)} title="Informações da loja" maxWidth="560px">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(20px,env(safe-area-inset-bottom))] md:px-7">
        <StoreInfoContent compact />
      </div>
    </Sheet>
  );
}
