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
| Opções/sabores (somando todos os produtos) | 328 | 330 (328 originais + 2 Fratelo adicionados — ver ajustes) |

A conferência é automática: `npm test` compara cada categoria, produto, grupo de opções, mínimo/máximo, nome e preço com o snapshot. As únicas diferenças permitidas são as listadas em [`docs/auditoria/ajustes-catalogo.json`](auditoria/ajustes-catalogo.json) (o snapshot nunca é editado).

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
5. **Pizza completa (ajuste de 12/2026):** em pizzas de 2 ou 3 sabores com todos os sabores escolhidos, o sabor mais caro vale o preço da pizza inteira de 1 sabor do mesmo tamanho — *somente* quando a fração cadastrada é exatamente esse preço dividido e arredondado ao centavo. Resultado: 3 × R$ 20,67 deixa de dar R$ 62,01 e passa a R$ 62,00 (preço da Grande Queijo); 3 × R$ 19,33 passa de R$ 57,99 para R$ 58,00. Frações com preço próprio continuam pela regra original. Tudo em centavos inteiros (`src/utils/pricing.ts`).

## Não existem no cardápio atual

Bordas recheadas, adicionais, combos, promoções ativas, produtos "mais vendidos", cupons, programa de fidelidade/cashback. Por isso **nada disso foi criado** no novo site.

## Informações comerciais encontradas

| Informação | Valor |
| --- | --- |
| Nome | Disk Pizza Esfiha Fiorella ("Disk Pizza & Esfiha Fiorella" na mensagem de boas-vindas) |
| Endereço | R. Maria Carvalho, 257 - Imbituva/PR |
| WhatsApp (botão do site) | (42) 99971-1898 — `wa.me/5542999711898` |
| Telefone cadastrado | (42) 99165-7562 |
| Tempo de entrega (cadastro original) | 40 min (retirada: 40 min) |
| Tempo de entrega (novo site) | **40 a 60 min** (informado pelo proprietário em 12/12/2026) |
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
| Horários (cadastro original) | Dom e Seg: fechado · Ter, Qua, Sex: 18:30–23:00 · **Qui: 00:00–23:59** · Sáb: 18:00–23:00 |
| Horários (novo site) | Dom e Seg: fechado · **Ter a Sex: 18:30–23:00** · Sáb: 18:00–23:00 (quinta corrigida em 11/12/2026) |
| Pedidos fora do horário | A plataforma original bloqueia; o novo site também (`blockOrdersWhenClosed: true`), com aviso já no carrinho |

## Pontos tratados na auditoria final (12/2026)

| # | Ponto | Situação |
| --- | --- | --- |
| 1 | **Quinta-feira 00:00–23:59** | **Corrigido** para 18:30–23:00 (confirmado pelo responsável). Atualizado em `src/config/store.ts` e nos dados estruturados do `index.html`; teste garante que os dois batem. |
| 2 | **1/2 Banana (Média 2 Sabores) = R$ 0,00** — opção `9807445` | **Mantido e documentado.** Nenhum preço foi atribuído. Como a pizza exige 2 sabores e cobra o mais caro, nunca sai de graça (ex.: com 1/2 Presunto = R$ 38,00, que é o "a partir de" exibido). Pela regra das outras metades seria R$ 23,00 (Média Banana R$ 46 ÷ 2). **Pendência do proprietário.** |
| 3 | **Fratelo (Da Casa)** ausente na Grande 2 e 3 sabores | **Corrigido** (autorizado). Adicionados "1/2 Fratelo (Da Casa)" = R$ 43,00 e "1/3 Fratelo (Da Casa)" = R$ 28,67, pela mesma regra das demais frações (Grande Fratelo R$ 86,00 ÷ 2 ou ÷ 3); descrição copiada da opção oficial `9816346`. Pizza completa com Fratelo: R$ 86,00. Rastreável em `ajustes-catalogo.json`. |
| 4 | **"Banana nevada"** sem fração | **Padronizado** só o nome exibido: "1/2 Banana Nevada" (Média e Grande 2 sabores), "1/3 Banana Nevada" (Grande 3 sabores), "Banana Nevada" (esfiha). Receita, descrição e preço inalterados. |
| 5 | **Arredondamento de 1/3** (R$ 62,01 / R$ 57,99) | **Regra ajustada** (autorizado), sem arredondamento arbitrário — ver regra 5 acima. |
| 6 | **Nomes inconsistentes** | **Padronizado** em 12/12/2026 (aprovado): Eldorado, Pizzaiolo e Strogonoff em pizzas e esfihas. Só os nomes exibidos; receitas e preços inalterados. |
| 7 | **Pix**: chave CNPJ 19.073.381/0001-67 com favorecido pessoa física "Luiz Odirlei de Oliveira" | **Mantido como cadastrado.** Pendência do proprietário. Para ocultar a chave: `pix.key = ''`. |
| 8 | **Telefones** | Pedidos vão **somente** para (42) 99971-1898 (`5542999711898`, botão de WhatsApp original). (42) 99165-7562 aparece apenas como "telefone cadastrado". Teste automatizado garante o número. |
| 9 | **Fotos ilustrativas** | Mantidas até haver fotos oficiais; agora sinalizadas como "Foto ilustrativa" no produto e no cardápio. Lista de substituição em [`IMAGENS.md`](IMAGENS.md). |

### Outras divergências de preço encontradas (mantidas, para conferência do proprietário)

Comparando cada fração com o preço da pizza inteira de 1 sabor do mesmo tamanho:

- **Média 2 Sabores:** 1/2 Xizi R$ 26,00 (Média Xizi R$ 56 ÷ 2 = R$ 28,00); 1/2 Brigadeiro, 1/2 Prestígio, 1/2 Crocante e 1/2 Banana Nevada a R$ 28,00 (Média doce R$ 46 ÷ 2 = R$ 23,00); 1/2 Banana R$ 0,00.
- **Grande 3 Sabores:** 1/3 Siciliana R$ 24,00 (Grande Siciliana R$ 68 ÷ 3 = R$ 22,67); 1/3 Calabresa com Catupiry R$ 22,67 (R$ 62 ÷ 3 = R$ 20,67).
- **Grande 2 Sabores:** todas as metades conferem.

### Padronização de nomes (aplicada em 12/12/2026, aprovada pelo proprietário)

| Antes | Onde | Agora |
| --- | --- | --- |
| Eldourado | pizzas salgadas (1, 2 e 3 sabores) | **Eldorado** |
| Pizzaíolo | pizzas salgadas (1, 2 e 3 sabores) | **Pizzaiolo** |
| Estrogonofe de Carne / de Frango | Esfihas Salgadas | **Strogonoff de Carne / de Frango** |

12 opções renomeadas, cada uma registrada em `renomearOpcoes` de `docs/auditoria/ajustes-catalogo.json`, com o nome original conferido pelos testes. As descrições (ingredientes) foram mantidas como no cadastro original.

## Limitações

- O site original estava **fechado** durante a auditoria; o fluxo de finalização não pôde ser concluído lá. As regras de checkout (taxa fixa, retirada desativada, formas de pagamento, Pix exibido após o envio) foram confirmadas pelos dados públicos da loja e pelo código público da plataforma.
- Nenhum dado foi inventado: o que não existia no original (bordas, adicionais, combos, redes sociais, tabela de bairros) foi deixado de fora ou configurável.
