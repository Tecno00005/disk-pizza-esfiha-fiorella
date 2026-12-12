import { motion } from 'framer-motion';
import { Check, Copy, MessageCircle, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { store } from '../config/store';
import { buildWhatsAppMessage, whatsappUrl, type Order } from '../services/order';
import { formatMoney } from '../utils/money';
import { buildPixPayload } from '../utils/pix';
import { WhatsAppIcon } from './WhatsAppIcon';

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        if (await copy(text)) {
          setDone(true);
          window.setTimeout(() => setDone(false), 2000);
        }
      }}
      className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-cream transition hover:bg-ink-soft"
    >
      {done ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      {done ? 'Copiado!' : label}
    </button>
  );
}

export function OrderSuccess({ order, onDone }: { order: Order; onDone: () => void }) {
  const message = buildWhatsAppMessage(order);
  const url = whatsappUrl(message);
  const isPix = order.payment.method === 'pix' && Boolean(store.pix.key);
  const pixPayload = isPix
    ? buildPixPayload({
        key: store.pix.key,
        receiverName: store.pix.receiverName,
        receiverCity: store.pix.receiverCity,
        amount: order.totals.total,
        txid: `FIORELLA${order.id}`,
      })
    : '';
  const [qr, setQr] = useState('');

  useEffect(() => {
    if (!pixPayload) return;
    QRCode.toDataURL(pixPayload, { margin: 1, width: 440, color: { dark: '#1d1411', light: '#fffdf8' } })
      .then(setQr)
      .catch(() => setQr(''));
  }, [pixPayload]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-8 md:px-10">
      <div className="mx-auto max-w-xl text-center">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="mx-auto mt-2 grid size-20 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-[0_18px_40px_-16px_#1f8f4e]"
        >
          <WhatsAppIcon className="size-10" />
        </motion.div>
        <p className="mt-5 text-xs font-bold tracking-[0.18em] text-muted uppercase">Pedido #{order.id}</p>
        <h3 className="mt-2 font-display-tight text-3xl leading-tight font-semibold">Seu pedido está pronto para ser enviado à equipe da Fiorella</h3>
        <p className="mt-3 text-muted">
          Abrimos o WhatsApp com a mensagem do pedido já preenchida. <strong className="text-ink">Para concluir, toque em “Enviar” na conversa.</strong> A confirmação acontece pela própria conversa com a pizzaria.
        </p>

        <ol className="mt-6 grid gap-2 text-left text-sm sm:grid-cols-3">
          {['WhatsApp aberto com o pedido', 'Toque em Enviar', 'A Fiorella responde por lá'].map((t, i) => (
            <li key={t} className="flex items-center gap-3 rounded-2xl bg-cream p-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-wine text-xs font-bold text-cream">{i + 1}</span>
              <span className="font-semibold">{t}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1f8f4e] px-6 font-bold text-white transition hover:bg-[#187a42]"
          >
            <MessageCircle className="size-5" aria-hidden="true" /> Abrir WhatsApp novamente
          </a>
          <CopyButton text={message} label="Copiar mensagem" />
        </div>
        <p className="mt-3 text-xs text-muted">
          WhatsApp da Fiorella: {store.whatsappDisplay} · Total {formatMoney(order.totals.total)}
        </p>

        {isPix && (
          <section className="mt-8 rounded-3xl border border-line bg-paper p-5 text-left shadow-card" aria-labelledby="pix-title">
            <h4 id="pix-title" className="flex items-center gap-2 text-lg font-bold">
              <QrCode className="size-5 text-basil" aria-hidden="true" /> Pagamento via Pix
            </h4>
            <p className="mt-1 text-sm text-muted">Pague pelo app do seu banco e envie o comprovante na conversa do WhatsApp.</p>
            <div className="mt-4 grid items-center gap-5 sm:grid-cols-[180px_1fr]">
              <div className="mx-auto aspect-square w-[180px] overflow-hidden rounded-2xl bg-cream p-2">
                {qr ? <img src={qr} alt={`QR Code Pix no valor de ${formatMoney(order.totals.total)}`} className="h-full w-full" /> : <div className="skeleton h-full w-full rounded-xl" />}
              </div>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-xs font-bold tracking-wider text-muted uppercase">Chave ({store.pix.keyType})</dt>
                  <dd className="tabular font-display-tight text-xl font-semibold">{store.pix.keyDisplay}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold tracking-wider text-muted uppercase">Favorecido</dt>
                  <dd className="font-semibold">{store.pix.receiverName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold tracking-wider text-muted uppercase">Valor</dt>
                  <dd className="tabular font-semibold">{formatMoney(order.totals.total)}</dd>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <CopyButton text={store.pix.key} label="Copiar chave" />
                  <CopyButton text={pixPayload} label="Pix copia e cola" />
                </div>
              </dl>
            </div>
            <p className="mt-4 text-xs text-muted">Confira o nome do favorecido no app do banco antes de confirmar o pagamento.</p>
          </section>
        )}

        <button type="button" onClick={onDone} className="mt-8 h-12 rounded-full px-6 font-bold text-ink ring-1 ring-line transition hover:bg-sand">
          Voltar ao cardápio
        </button>
      </div>
    </div>
  );
}
