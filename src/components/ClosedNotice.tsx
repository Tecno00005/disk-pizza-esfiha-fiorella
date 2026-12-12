import { Clock3 } from 'lucide-react';
import { store } from '../config/store';
import { useStoreStatus } from '../hooks/useStoreStatus';

/**
 * Aviso de loja fechada, mostrado cedo (carrinho e todas as etapas do checkout) para que o cliente
 * não descubra só no fim que não pode enviar o pedido. Some sozinho quando a loja está aberta.
 */
export function ClosedNotice({ className = '' }: { className?: string }) {
  const status = useStoreStatus();
  if (status.open) return null;
  const when = status.label.replace(/^Fechado · /, '');
  return (
    <div className={`flex gap-3 rounded-2xl bg-gold-soft p-3.5 text-[14px] leading-snug text-wine-deep ${className}`} role="status">
      <Clock3 className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" />
      <p>
        <strong>Estamos fechados agora</strong>
        {when !== 'Fechado' && <> · {when}</>}.{' '}
        {store.blockOrdersWhenClosed
          ? 'Você pode montar o pedido; o envio pelo WhatsApp é liberado no horário de funcionamento.'
          : 'Você pode enviar o pedido; ele será respondido no horário de funcionamento.'}
      </p>
    </div>
  );
}
