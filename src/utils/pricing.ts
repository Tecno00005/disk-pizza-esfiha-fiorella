import type { OptionGroup, Product, Selections } from '../data/types';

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
 */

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
    const highest = Math.max(...chosen.map((o) => o.price));
    const qty = chosen.reduce((n, o) => n + sel[o.id], 0);
    return highest * qty;
  }
  return chosen.reduce((sum, o) => sum + o.price * sel[o.id], 0);
}

export function unitPrice(product: Product, selections: Selections): number {
  return product.basePrice + product.groups.reduce((sum, g) => sum + groupTotal(g, selections), 0);
}

export function lineTotal(product: Product, selections: Selections, quantity: number): number {
  return unitPrice(product, selections) * quantity;
}

/** Valor que cada opção escolhida representa no item (para detalhamento). */
export function optionChargedPrice(group: OptionGroup, selections: Selections, optionId: string): number {
  const sel = selections[group.id] ?? {};
  const opt = group.options.find((o) => o.id === optionId);
  if (!opt) return 0;
  const qty = sel[optionId] ?? 0;
  if (group.pricing === 'highest') {
    const chosen = group.options.filter((o) => (sel[o.id] ?? 0) > 0);
    const highest = Math.max(0, ...chosen.map((o) => o.price));
    return highest * qty;
  }
  return opt.price * qty;
}

/** Menor preço possível do produto respeitando as quantidades mínimas e as regras de cada grupo. */
export function fromPrice(product: Product): number {
  let total = product.basePrice;
  for (const g of product.groups) {
    if (g.min <= 0) continue;
    const prices = g.options.map((o) => o.price).sort((a, b) => a - b);
    if (prices.length === 0) continue;
    if (g.uniqueChoice) {
      const cheapest = prices.slice(0, g.min);
      total += g.pricing === 'highest' ? Math.max(...cheapest) * g.min : cheapest.reduce((a, b) => a + b, 0);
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
