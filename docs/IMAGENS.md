# Imagens do site — revisão e substituição

Revisão feita em 12/12/2026 com `node scripts/qa/images.mjs` (dimensões, peso, formato, uso no código e duplicadas) e com o teste de navegador `scripts/qa/e2e.mjs` (nenhuma imagem quebrada, nenhum deslocamento de layout medido durante a rolagem: CLS = 0).

## Situação

- **Formato:** todas as fotos em WebP, em duas larguras (480/960 px para produtos, 800/1600 px para banners) escolhidas pelo navegador via `srcset`; bebidas em 420×420 px. Ícones em PNG com paleta (o de 512 px caiu de 451 KB para 108 KB).
- **Proporções:** produtos 4:3 (recortados com foco automático); cartões e modais reservam o espaço com `aspect-ratio`, então o carregamento não empurra o conteúdo.
- **Duplicadas:** nenhuma.
- **Quebradas:** nenhuma (todas as requisições respondem 200 no teste de navegador).
- **Removidas por não serem usadas:** `banners/forno-*.webp` e `logo/fiorella-logo-512.png` (os originais continuam em `assets-src/`).
- **Sinalização:** as fotos de pizzas e esfihas são **ilustrativas** (banco de imagens com licença livre, ver README). O site informa isso no cardápio ("Fotos de pizzas e esfihas são ilustrativas.") e no produto ("Foto ilustrativa"). As bebidas usam as imagens do cardápio original.

## O que substituir quando houver fotos oficiais da Fiorella

Prioridade **alta** = a foto atual não representa bem o produto.

| Prioridade | Arquivo de origem (`assets-src/photos/`) | Onde aparece | Observação |
| --- | --- | --- | --- |
| **Alta** | `esfihas-doces.jpg` | Produto "Esfihas Doces" | A foto mostra uma torta/pizza de chocolate, não esfihas. |
| Média | `pizza-media-salgada.jpg` | Pizza Média Salgada - 1 Sabor | Ilustrativa. |
| Média | `pizza-grande-salgada.jpg` | Pizza Grande Salgada - 1 Sabor | Ilustrativa. |
| Média | `pizza-media-2-sabores.jpg` | Pizza Média - 2 Sabores | Ilustrativa (não mostra dois sabores). |
| Média | `pizza-grande-2-sabores.jpg` | Pizza Grande - 2 Sabores | Ilustrativa (não mostra dois sabores). |
| Média | `pizza-grande-3-sabores.jpg` | Pizza Grande - 3 Sabores | Ilustrativa. |
| Média | `pizza-media-doce.jpg` | Pizza Média Doce - 1 Sabor | Ilustrativa. |
| Média | `pizza-grande-doce.jpg` | Pizza Grande Doce - 1 Sabor | Ilustrativa. |
| Média | `esfihas-salgadas.jpg` | Esfihas Salgadas | Ilustrativa, mas coerente com o produto. |
| Baixa | `hero-pepperoni.jpg` | Destaque da página inicial e imagem de compartilhamento | Ilustrativa. |
| Baixa | `cat-salgadas.jpg`, `cat-meio-a-meio.jpg`, `cat-doces.jpg`, `cat-esfihas.jpg`, `cat-bebidas.jpg` | Ícones/banners das categorias | Ilustrativas. |
| Baixa | `cheese-pull.jpg`, `preparo-esfiha.jpg` | Seção "A casa" | Ilustrativas. |

### Como trocar

1. Coloque a foto nova (JPG, de preferência 1600 px ou mais, horizontal) em `assets-src/photos/` com **o mesmo nome** do arquivo da tabela.
2. Rode `npm run images` (gera os WebP em `public/assets/`).
3. Se não for mais ilustrativa, ajuste os avisos em `src/sections/Menu.tsx` e `src/components/ProductModal.tsx`.
4. `npm test && npm run build`, confira e publique.
