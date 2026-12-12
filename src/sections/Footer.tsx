import { Logo } from '../components/Logo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { store } from '../config/store';
import { categories, categoryTitle } from '../data/catalog';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream" aria-labelledby="footer-title">
      <div className="checker-edge h-4 w-full rotate-180 opacity-90" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={64} />
            <div>
              <h2 id="footer-title" className="font-display-tight text-2xl font-semibold">
                Fiorella
              </h2>
              <p className="text-xs font-semibold tracking-[0.2em] text-cream/60 uppercase">Disk Pizza &amp; Esfiha</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">Momentos especiais merecem uma Fiorella. Peça pelo site e finalize pelo WhatsApp.</p>
          <a
            href={`https://wa.me/${store.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Fiorella.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#1f8f4e] px-5 text-sm font-bold text-white transition hover:bg-[#187a42]"
          >
            <WhatsAppIcon className="size-4" /> Falar no WhatsApp
          </a>
        </div>
        <nav aria-label="Cardápio">
          <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Cardápio</h3>
          <ul className="mt-4 space-y-2.5 text-[15px] text-cream/75">
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`#cat-${c.slug}`} className="transition hover:text-cream">
                  {categoryTitle(c)}
                </a>
              </li>
            ))}
            <li>
              <a href="#sabores" className="transition hover:text-cream">
                Carta de sabores
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Horários</h3>
          <ul className="tabular mt-4 space-y-1.5 text-[14px] text-cream/75">
            {store.openingHours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3">
                <span>{h.label}</span>
                <span>{h.shifts.length ? h.shifts.map((s) => `${s.open}–${s.close}`).join(', ') : 'Fechado'}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Contato</h3>
          <address className="mt-4 space-y-2.5 text-[15px] text-cream/75 not-italic">
            <p>{store.address.full}</p>
            <p>
              WhatsApp:{' '}
              <a className="font-semibold text-cream hover:underline" href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noopener noreferrer">
                {store.whatsappDisplay}
              </a>
            </p>
            <p>
              Telefone:{' '}
              <a className="font-semibold text-cream hover:underline" href={`tel:+${store.phone}`}>
                {store.phoneDisplay}
              </a>
            </p>
            {store.social.instagram && (
              <p>
                <a href={store.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Instagram
                </a>
              </p>
            )}
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-cream/45 md:flex-row md:justify-between md:px-8">
          <p>
            © {year} {store.name}. Pedidos enviados pelo WhatsApp; o pagamento é feito diretamente com a pizzaria.
          </p>
          <p>Fotos ilustrativas (Unsplash e fotos dos produtos).</p>
        </div>
      </div>
    </footer>
  );
}
