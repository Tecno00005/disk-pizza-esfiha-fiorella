# Auditoria do cardápio atual — InstaDelivery

- **Página auditada:** https://instadelivery.com.br/diskpizzaesfihafiorella
- **Data:** 11/12/2026, ~22h40 (horário de São Paulo)
- **Método:** navegação real na página (categorias, modais de produto, informações da loja), inspeção do estado da aplicação Vue, leitura do endpoint público que a própria página consome (`https://app.instadelivery.com.br/api/stores/by-slug/diskpizzaesfihafiorella`) e análise do JavaScript público para entender as regras de preço.
- **Fonte de dados preservada:** [`docs/auditoria/instadelivery-snapshot-2026-12-11.json`](auditoria/instadelivery-snapshot-2026-12-11.json) — o arquivo `src/data/catalog.generated.ts` é gerado a partir dele por `scripts/build-catalog.mjs` (nenhum preço foi digitado à mão).

## Conferência de quantidades

| Item | Site original | Novo site |
| --- | --- | --- |
| Categorias (abas) | 5 | 5 |
| Produtos | 21 | 21 |
| Opções/sabores (somando todos os produtos) | 328 | 328 |

A conferência é automática: `npm test` compara cada categoria, produto, grupo de opções, mínimo/máximo, nome e preço com o snapshot.

## Navegação do site original

Abas: **Topo · PIZZAS SALGADAS · PIZZAS MEIO A MEIO · PIZZAS DOCES · ESFIHAS · BEBIDAS**, campo "Digite para buscar um item", botão de WhatsApp, botão "Login", avaliação 5.0, selo "Fechado temp." fora do horário, carrinho lateral e modal de informações (horários, pagamento, taxa).

## Categorias e produtos

### PIZZAS SALGADAS (2 produtos)
| Produto | Etiqueta | Regra | Sabores |
| --- | --- | --- | --- |
| Pizza Média Salgada - 1 Sabor | 30 cm | escolher 1 | 48 sabores, R$ 38,00 a R$ 76,00 |
| Pizza Grande Salgada - 1 Sabor | 35 cm | escolher 1 | 48 sabores, R$ 58,00 a R$ 86,00 |

### PIZZAS MEIO A MEIO (3 produtos)
| Produto | Etiqueta | Regra | Sabores |
| --- | --- | --- | --- |
| Pizza Média - 2 Sabores | 30 cm | exatamente 2, sem repetir | 53 metades (salgadas + doces) |
| Pizza Grande - 2 Sabores | 35 cm | exatamente 2, sem repetir | 52 metades |
| Pizza Grande - 3 Sabores | 35 cm | exatamente 3, sem repetir | 52 terços |

### PIZZAS DOCES (2 produtos)
| Produto | Etiqueta | Sabores |
| --- | --- | --- |
| Pizza Média Doce - 1 Sabor | 30 cm | 5 sabores, R$ 46,00 |
| Pizza Grande Doce - 1 Sabor | 35 cm | 5 sabores, R$ 66,00 |

### ESFIHAS (2 produtos)
| Produto | Regra | Sabores |
| --- | --- | --- |
| Esfihas Salgadas | de 1 a 50 unidades, quantidade livre por sabor | 53 sabores (R$ 5,50 / R$ 6,00 / R$ 6,50 / R$ 7,00) |
| Esfihas Doces | de 1 a 50 unidades, quantidade livre por sabor | 12 sabores (R$ 5,50 / R$ 6,00 / R$ 7,00) |

### BEBIDAS (12 produtos)
Coca Cola Zero Lata (R$ 6,00) · Guaraná Antárctica Lata (R$ 6,00) · Coca Cola 600 mL (R$ 8,00) · Coca Cola Zero 600 mL (R$ 8,00) · Guaraná Antárctica 600 mL (R$ 8,00) · Coca Cola Lata (R$ 6,00) · Coca Cola 1L (R$ 10,00) · Coca Cola 2L (R$ 15,00) · Coca Cola Zero 2L (R$ 15,00) · Guaraná Antárctica 2L (R$ 14,00) · Água s/ Gás (R$ 5,00) · Água c/ Gás (R$ 5,50)

A lista completa de sabores, ingredientes e preços está no snapshot e no site (seção "Carta de sabores").

## Regras de preço (confirmadas no código público da plataforma)

1. Preço do item = preço base + soma dos grupos de opções; total da linha = preço × quantidade.
2. **Pizzas de 2 e 3 sabores** (grupos `is_pizza`): cada sabor escolhido é cobrado pelo valor do **sabor mais caro** selecionado. Ex.: Média 1/2 Peruana (R$ 26) + 1/2 Queijo (R$ 21) = 2 × R$ 26 = **R$ 52,00**.
3. **Esfihas**: soma de preço × quantidade de cada sabor (até 50 unidades por item).
4. Pizzas de 1 sabor e bebidas: preço do sabor / preço do produto.

## Não existem no cardápio atual

Bordas recheadas, adicionais, combos, promoções ativas, produtos "mais vendidos", cupons, programa de fidelidade/cashback. Por isso **nada disso foi criado** no novo site.

## Informações comerciais encontradas

| Informação | Valor |
| --- | --- |
| Nome | Disk Pizza Esfiha Fiorella ("Disk Pizza & Esfiha Fiorella" na mensagem de boas-vindas) |
| Endereço | R. Maria Carvalho, 257 - Imbituva/PR |
| WhatsApp (botão do site) | (42) 99971-1898 — `wa.me/5542999711898` |
| Telefone cadastrado | (42) 99165-7562 |
| Tempo de entrega | 40 min (retirada: 40 min) |
| Taxa de entrega | **Taxa fixa R$ 7,00** (`fee_type = 7`); sem tabela de bairros |
| Cidades atendidas | Imbituva (nenhuma lista adicional cadastrada) |
| Retirada no balcão | **Desativada** (`take_out = 0`) |
| Consumo no local | Desativado |
| Pedido mínimo | Sem mínimo |
| CEP | Não solicitado |
| Formas de pagamento | Dinheiro · PIX (chave exibida após o envio) · Cartão de Débito - Maquininha · Cartão de Crédito - Maquininha |
| Chave Pix | CNPJ 19.073.381/0001-67 — favorecido "Luiz Odirlei de Oliveira" |
| Avaliação | 5.0 |
| Redes sociais | Nenhuma cadastrada |
| Horários | Dom e Seg: fechado · Ter, Qua, Sex: 18:30–23:00 · **Qui: 00:00–23:59** · Sáb: 18:00–23:00 |

## Pontos que precisam de validação da pizzaria

1. **Quinta-feira 00:00–23:59** — parece configuração provisória/engano no InstaDelivery. O novo site reproduz o cadastro (`src/config/store.ts`).
2. **1/2 Banana (Pizza Média - 2 Sabores) custa R$ 0,00** no cadastro original. Como o meio a meio cobra pelo sabor mais caro, o total nunca fica zerado, mas o valor deveria ser conferido (na grande custa R$ 33).
3. **"1/2 Fratelo (Da Casa)" só existe na Média 2 sabores** — não aparece na Grande 2 sabores nem na Grande 3 sabores.
4. **"Banana nevada"** nos produtos meio a meio aparece sem o prefixo "1/2"/"1/3" e com descrição incompleta ("Mussarela, banana, chocolate branco"); na Esfiha Doce a descrição começa com "Mussarela".
5. **Preços de 1/3 com dízima** (ex.: R$ 20,67, R$ 19,33): a regra original gera totais como R$ 62,01 e R$ 57,99. Reproduzido fielmente; vale arredondar no cadastro.
6. **Nomes**: "Eldourado" (pizza) × "Eldorado" (esfiha); "Pizzaíolo" (pizza) × "Pizzaiolo" (esfiha); "Estrogonofe" (esfiha) × "Strogonoff" (pizza). Mantidos como no original.
7. **Chave Pix**: é um CNPJ com favorecido pessoa física. Confirmar antes de divulgar. Para ocultar a chave, deixe `pix.key` vazio em `src/config/store.ts`.
8. **Qual telefone recebe os pedidos**: o site usa o WhatsApp do botão original, (42) 99971-1898. O telefone (42) 99165-7562 aparece como contato.
9. **Fotos**: as fotos de pizzas e esfihas são ilustrativas (Unsplash, licença livre para uso comercial). As fotos das bebidas são as mesmas do cardápio atual. O ideal é substituir por fotos reais da casa.

## Limitações

- O site original estava **fechado** durante a auditoria; o fluxo de finalização não pôde ser concluído lá. As regras de checkout (taxa fixa, retirada desativada, formas de pagamento, Pix exibido após o envio) foram confirmadas pelos dados públicos da loja e pelo código público da plataforma.
- Nenhum dado foi inventado: o que não existia no original (bordas, adicionais, combos, redes sociais, tabela de bairros) foi deixado de fora ou configurável.
