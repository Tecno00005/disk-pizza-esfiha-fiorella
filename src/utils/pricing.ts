import type { Option, OptionGroup, Product, Selections } from '../data/types';

/**
 * Fonte única de verdade para preços. Usada pelo modal do produto, carrinho,
 * checkout e mensagem do WhatsApp — garante que os valores nunca divergem.
 *
 * Regras reproduzidas da plataforma original (InstaDelivery):
 *  - preço do item = preço base + soma dos grupos de opções;
 *  - grupo "sum": Σ preço_da_opção × quantidade;
 *  - grupo "highest" (pizza de 2/3 sabores): cada sabor escolhido é cobrado
 *    pelo valor do sabor MAIS CARO selecionado;
 *  - total da linha = preço do item × quantidade.
 *
 * Regra de pizza completa (ajuste aprovado em 11/12/2026, docs/auditoria/ajustes-catalogo.json):
 *  com todos os sabores escolhidos, cada sabor vale o preço da pizza inteira (1 sabor, mesmo tamanho)
 *  quando a fração cadastrada é exatamente esse preço dividido — assim 3 × R$ 20,67 = R$ 62,01
 *  vira R$ 62,00 (preço da Grande de 1 sabor). Frações com preço próprio seguem fração × nº de sabores.
 *  Todos os valores são centavos inteiros; nada é arredondado aqui.
 */

/** Valor da pizza completa se o sabor for o mais caro: preço inteiro (quando conhecido) ou fração × nº de sabores. */
const wholeValue = (o: Option, slices: number) => o.fullPrice ?? o.price * slices;

export function groupSelectedCount(selections: Selections, groupId: string): number {
  const g = selections[groupId];
  if (!g) return 0;
  return Object.values(g).reduce((n, q) => n + q, 0);
}

export function groupTotal(group: OptionGroup, selections: Selections): number {
  const sel = selections[group.id] ?? {};
  const chosen = group.options.filter((o) => (sel[o.id] ?? 0) > 0);
  if (chosen.length === 0) return 0;
  if (group.pricing === 'highest') {
    const qty = chosen.reduce((n, o) => n + sel[o.id], 0);
    if (group.max > 1 && qty === group.max) return Math.max(...chosen.map((o) => wholeValue(o, group.max)));
    return Math.max(...chosen.map((o) => o.price)) * qty;
  }
  return chosen.reduce((sum, o) => sum + o.price * sel[o.id], 0);
}

export function unitPrice(product: Product, selections: Selections): number {
  return product.basePrice + product.groups.reduce((sum, g) => sum + groupTotal(g, selections), 0);
}

export function lineTotal(product: Product, selections: Selections, quantity: number): number {
  return unitPrice(product, selections) * quantity;
}

/** Menor preço possível do produto respeitando as quantidades mínimas e as regras de cada grupo. */
export function fromPrice(product: Product): number {
  let total = product.basePrice;
  for (const g of product.groups) {
    if (g.min <= 0) continue;
    const prices = g.options.map((o) => o.price).sort((a, b) => a - b);
    if (prices.length === 0) continue;
    if (g.uniqueChoice && g.pricing === 'highest') {
      // Menor "maior valor" possível entre min sabores distintos = o min-ésimo menor valor de pizza completa.
      const values = g.options.map((o) => (g.min === g.max && g.max > 1 ? wholeValue(o, g.max) : o.price * g.min)).sort((a, b) => a - b);
      total += values[g.min - 1];
    } else if (g.uniqueChoice) {
      total += prices.slice(0, g.min).reduce((a, b) => a + b, 0);
    } else {
      total += prices[0] * g.min;
    }
  }
  return total;
}

export interface ValidationIssue {
  groupId: string;
  message: string;
}

export function validateSelections(product: Product, selections: Selections): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  for (const g of product.groups) {
    const count = groupSelectedCount(selections, g.id);
    if (count < g.min) {
      const missing = g.min - count;
      const noun = product.kind === 'esfiha' ? 'esfiha' : g.min > 1 ? 'sabor' : 'opção';
      issues.push({
        groupId: g.id,
        message:
          g.min === 1
            ? `Escolha ${noun === 'esfiha' ? 'pelo menos 1 esfiha' : '1 sabor'}.`
            : `Faltam ${missing} ${noun}${missing > 1 ? (noun === 'sabor' ? 'es' : 's') : ''}.`,
      });
    }
    if (count > g.max) {
      issues.push({ groupId: g.id, message: `Máximo de ${g.max} itens neste grupo.` });
    }
  }
  return issues;
}

/** Remove opções inexistentes e quantidades zeradas (ex.: carrinho salvo de uma versão antiga do cardápio). */
export function sanitizeSelections(product: Product, selections: Selections): Selections {
  const out: Selections = {};
  for (const g of product.groups) {
    const sel = selections[g.id];
    if (!sel) continue;
    const clean: Record<string, number> = {};
    for (const o of g.options) {
      const q = Math.floor(sel[o.id] ?? 0);
      if (q > 0) clean[o.id] = g.uniqueChoice ? 1 : q;
    }
    if (Object.keys(clean).length) out[g.id] = clean;
  }
  return out;
}
