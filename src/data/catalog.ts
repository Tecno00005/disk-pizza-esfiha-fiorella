import { categories, products } from './catalog.generated';
import type { Category, Product } from './types';
import { fromPrice } from '../utils/pricing';

export { categories, products };

/** Textos editoriais das categorias (apresentação; não alteram o cardápio). */
export const categoryCopy: Record<string, { title: string; kicker: string; blurb: string }> = {
  'pizzas-salgadas': {
    title: 'Pizzas Salgadas',
    kicker: '1 sabor · média 30 cm ou grande 35 cm',
    blurb: 'Escolha a sua preferida entre os sabores clássicos e especiais da casa.',
  },
  'pizzas-meio-a-meio': {
    title: 'Pizzas Meio a Meio',
    kicker: '2 ou 3 sabores na mesma pizza',
    blurb: 'Combine sabores salgados e doces. O valor segue o sabor de maior preço escolhido.',
  },
  'pizzas-doces': {
    title: 'Pizzas Doces',
    kicker: 'Para fechar a noite',
    blurb: 'Brigadeiro, prestígio, banana e outros sabores doces.',
  },
  esfihas: {
    title: 'Esfihas',
    kicker: 'Salgadas e doces · monte do seu jeito',
    blurb: 'Escolha quantas quiser de cada sabor, até 50 por pedido de esfihas.',
  },
  bebidas: {
    title: 'Bebidas',
    kicker: 'Geladas para acompanhar',
    blurb: 'Refrigerantes em lata, 600 mL, 1 L e 2 L e água com ou sem gás.',
  },
};

const productById = new Map(products.map((p) => [p.id, p]));
const categoryById = new Map(categories.map((c) => [c.id, c]));

export const getProduct = (id: string): Product | undefined => productById.get(id);
export const getCategory = (id: string): Category | undefined => categoryById.get(id);
export const productsByCategory = (categoryId: string) => products.filter((p) => p.categoryId === categoryId);
export const productFromPrice = (p: Product) => fromPrice(p);

export function categoryTitle(c: Category): string {
  return categoryCopy[c.slug]?.title ?? c.name;
}

/** Remove prefixos "1/2 " e "1/3 " para comparar sabores entre produtos. */
export const flavorKey = (name: string) =>
  name
    .replace(/^1\/[23]\s+/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

export interface FlavorEntry {
  key: string;
  name: string;
  description: string;
  kind: 'salgada' | 'doce';
  /** Produtos de 1 sabor onde este sabor está disponível */
  offers: { productId: string; groupId: string; optionId: string; label: string; price: number }[];
}

/**
 * Carta de sabores: agrupa os sabores das pizzas de 1 sabor (salgadas e doces)
 * mostrando o preço oficial de cada tamanho.
 */
export function buildFlavorCatalog(): FlavorEntry[] {
  const singleFlavor = [
    { id: '5387548', label: 'Média', kind: 'salgada' as const },
    { id: '5387550', label: 'Grande', kind: 'salgada' as const },
    { id: '5395382', label: 'Média', kind: 'doce' as const },
    { id: '5395384', label: 'Grande', kind: 'doce' as const },
  ];
  const map = new Map<string, FlavorEntry>();
  for (const sf of singleFlavor) {
    const p = getProduct(sf.id);
    if (!p) continue;
    const g = p.groups[0];
    for (const o of g.options) {
      const key = `${sf.kind}:${flavorKey(o.name)}`;
      let entry = map.get(key);
      if (!entry) {
        entry = { key, name: o.name, description: o.description, kind: sf.kind, offers: [] };
        map.set(key, entry);
      }
      entry.offers.push({ productId: p.id, groupId: g.id, optionId: o.id, label: sf.label, price: o.price });
    }
  }
  return [...map.values()];
}
