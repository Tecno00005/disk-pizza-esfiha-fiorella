# Disk Pizza & Esfiha Fiorella — site de pedidos

Novo site oficial de pedidos da **Disk Pizza & Esfiha Fiorella** (Imbituva/PR): cardápio completo, personalização de pizzas e esfihas, carrinho, checkout em etapas e envio do pedido pelo WhatsApp. Aplicação 100% estática, publicada no GitHub Pages.

**Site:** https://tecno00005.github.io/disk-pizza-esfiha-fiorella/

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4 (tokens de marca em `src/styles/index.css`)
- Framer Motion (animações) e Lucide (ícones)
- Fontes self-hosted (Fraunces + Manrope via Fontsource)
- Vitest (testes de cardápio, preços e mensagem)
- GitHub Actions → GitHub Pages

Sem backend, banco de dados, gateway de pagamento ou segredos no código.

## Estrutura

```
docs/
  AUDITORIA.md                         relatório da auditoria do cardápio atual
  auditoria/instadelivery-snapshot-…   dados oficiais capturados (fonte do cardápio)
scripts/
  build-catalog.mjs                    gera src/data/catalog.generated.ts a partir do snapshot
  optimize-images.mjs                  gera WebP/ícones/OG em public/assets a partir de assets-src/
assets-src/                            imagens originais (fotos, logo, bebidas)
public/assets/                         imagens otimizadas servidas pelo site
src/
  config/store.ts                      ★ TODAS as informações comerciais (WhatsApp, taxa, horários, Pix…)
  data/                                tipos e cardápio (gerado) + textos das categorias
  utils/pricing.ts                     ★ fonte única de preços (modal, carrinho, checkout e mensagem)
  services/order.ts                    pedido, totais, mensagem e link do WhatsApp
  hooks/                               carrinho (LocalStorage), estado de UI, horário
  components/                          cabeçalho, cards, modal de produto, carrinho, checkout…
  sections/                            hero, cardápio, carta de sabores, a casa, informações, rodapé
.github/workflows/deploy.yml           testes + build + deploy automático
```

## Como alterar informações

| O que | Onde |
| --- | --- |
| WhatsApp que recebe os pedidos, telefone, endereço | `src/config/store.ts` |
| Taxa de entrega (fixa) ou tabela de bairros | `store.delivery.fixedFee` / `store.delivery.neighborhoods` |
| Ativar retirada no balcão | `store.pickupEnabled = true` |
| Bloquear pedidos fora do horário | `store.blockOrdersWhenClosed = true` |
| Horários | `store.openingHours` |
| Formas de pagamento e chave Pix | `store.paymentMethods` / `store.pix` (deixe `key` vazio para ocultar) |
| Produtos, sabores e preços | atualize o snapshot em `docs/auditoria/` e rode `node scripts/build-catalog.mjs` |
| Fotos | troque em `assets-src/` e rode `npm run images` |

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # confere cardápio x snapshot, regras de preço e mensagem do WhatsApp
npm run build      # gera dist/ (base /disk-pizza-esfiha-fiorella/)
npm run preview    # serve o build em http://localhost:4173/disk-pizza-esfiha-fiorella/
```

Cada `push` na branch `main` roda os testes, gera o build e publica no GitHub Pages.

## Como o pedido funciona

1. O cliente monta o carrinho (salvo no LocalStorage do navegador).
2. Checkout em 4 etapas: dados → entrega → pagamento → revisão.
3. Ao confirmar, o site gera um número de pedido local, monta a mensagem e abre `https://wa.me/<número>?text=…`.
4. **O cliente precisa tocar em "Enviar" no WhatsApp**: o site não envia nada em segundo plano e não confirma recebimento (não há backend).
5. Para Pix, a tela final mostra a chave, o "Pix copia e cola" e o QR Code com o valor do pedido.

## Pendências e evoluções futuras

- Validar com a pizzaria os itens listados em [`docs/AUDITORIA.md`](docs/AUDITORIA.md#pontos-que-precisam-de-validação-da-pizzaria).
- Trocar as fotos ilustrativas por fotos reais dos produtos.
- Painel administrativo / backend para editar cardápio, receber pedidos e controlar status.
- Pagamento online (gateway), cupons e programa de fidelidade, se desejado.
- Domínio próprio (defina `VITE_BASE=/` no build).

## Créditos das imagens

Fotos de pizzas, esfihas e ambientes: [Unsplash](https://unsplash.com/license) (licença livre para uso comercial). Fotos das bebidas: cardápio atual da Fiorella. Logo: arte oficial da Fiorella.
