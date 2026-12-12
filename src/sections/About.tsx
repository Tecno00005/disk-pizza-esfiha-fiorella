import type { CSSProperties } from 'react';
import { Clock3, CreditCard, PieChart, Sparkles } from 'lucide-react';
import { Img } from '../components/Img';
import { useReveal } from '../hooks/useReveal';
import { store } from '../config/store';
import { products } from '../data/catalog';

const esfihaFlavors = products.filter((p) => p.kind === 'esfiha').reduce((n, p) => n + p.groups.reduce((m, g) => m + g.options.length, 0), 0);

const features = [
  { icon: PieChart, title: 'Até 3 sabores', text: 'Média ou grande com 2 sabores; grande com até 3. Salgados ou doces.' },
  { icon: Sparkles, title: `${esfihaFlavors} sabores de esfiha`, text: 'Salgadas e doces — monte a sua combinação.' },
  { icon: Clock3, title: `~${store.estimatedDeliveryMinutes} minutos`, text: `Tempo médio de entrega em ${store.address.city}.` },
  { icon: CreditCard, title: 'Pague na entrega', text: 'Dinheiro, Pix ou cartão na maquininha.' },
];

export function About() {
  const revealA = useReveal<HTMLDivElement>();
  const revealB = useReveal<HTMLDivElement>();
  return (
    <section id="casa" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28" aria-labelledby="casa-title">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div ref={revealA}>
            <Img
              name="banners/cheese-pull"
              variant="banner"
              sizes="(min-width: 1024px) 600px, 100vw"
              alt="Fatia de pizza sendo servida com queijo derretido"
              wrapperClassName="aspect-[4/5] w-[82%] rounded-[32px] shadow-lift"
            />
          </div>
          <div ref={revealB} style={{ '--reveal-delay': '120ms' } as CSSProperties} className="absolute right-0 -bottom-8 w-[48%]">
            <Img
              name="banners/preparo-esfiha"
              variant="banner"
              sizes="(min-width: 1024px) 320px, 50vw"
              alt="Esfihas abertas sendo preparadas"
              wrapperClassName="aspect-square rounded-[28px] border-[6px] border-cream shadow-lift"
            />
          </div>
        </div>

        <div className="pt-8 lg:pt-0">
          <p className="text-xs font-extrabold tracking-[0.22em] text-tomato uppercase">A casa</p>
          <h2 id="casa-title" className="mt-3 font-display-tight text-4xl leading-[1.04] font-semibold text-balance md:text-[56px]">
            A pizzaria do chef de bigode, agora com <span className="text-basil italic">pedido online</span>.
          </h2>
          <div className="mt-5 max-w-xl space-y-4 text-[17px] leading-relaxed text-muted">
            <p>
              Em Imbituva, a Fiorella é o lugar de quem acredita que bons momentos também começam à mesa. Com pizzas e esfihas preparadas para
              tornar cada refeição mais especial, a casa reúne sabor e praticidade em uma experiência pensada para compartilhar.
            </p>
            <p>
              Seja em um jantar tranquilo em família, uma noite entre amigos ou naquele momento em que bate a vontade de comer algo gostoso, a
              Fiorella está pronta para fazer parte da ocasião.
            </p>
            <p>
              Agora, você também pode escolher seus sabores favoritos diretamente pelo nosso site e enviar seu pedido. Mais facilidade para pedir,
              mais tempo para aproveitar.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.title} className="rounded-3xl bg-paper p-5 ring-1 ring-line/70">
                <f.icon className="size-6 text-tomato" aria-hidden="true" />
                <h3 className="mt-3 text-[17px] font-bold">{f.title}</h3>
                <p className="mt-1 text-[14px] leading-snug text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
