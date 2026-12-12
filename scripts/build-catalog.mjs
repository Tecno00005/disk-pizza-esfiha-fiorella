// Converte o snapshot auditado do cardápio (docs/auditoria) em src/data/catalog.generated.ts.
// Nenhum produto, preço ou opção é digitado à mão: tudo vem do snapshot oficial.
// Uso: node scripts/build-catalog.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const snap = JSON.parse(
  fs.readFileSync(path.join(root, 'docs/auditoria/instadelivery-snapshot-2026-12-11.json'), 'utf8'),
);

// Ajustes rastreáveis aprovados (Fratelo, grafia da Banana Nevada, regra de pizza completa).
const adj = JSON.parse(fs.readFileSync(path.join(root, 'docs/auditoria/ajustes-catalogo.json'), 'utf8'));

const cents = (v) => Math.round(Number(v || 0) * 100);
const clean = (s) => (s == null ? '' : String(s).replace(/\s+/g, ' ').trim());
const slugify = (s) =>
  clean(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Imagens locais escolhidas para cada produto (fotos licenciadas / fotos oficiais das bebidas)
const productImages = {
  5387548: 'products/pizza-media-salgada',
  5387550: 'products/pizza-grande-salgada',
  5387549: 'products/pizza-media-2-sabores',
  5387551: 'products/pizza-grande-2-sabores',
  5387554: 'products/pizza-grande-3-sabores',
  5395382: 'products/pizza-media-doce',
  5395384: 'products/pizza-grande-doce',
  5387560: 'products/esfihas-salgadas',
  5387583: 'products/esfihas-doces',
};

const categoryMeta = {
  943536: { slug: 'pizzas-salgadas', banner: 'banners/cat-salgadas', kind: 'pizza' },
  943537: { slug: 'pizzas-meio-a-meio', banner: 'banners/cat-meio-a-meio', kind: 'pizza' },
  943513: { slug: 'pizzas-doces', banner: 'banners/cat-doces', kind: 'pizza' },
  941986: { slug: 'esfihas', banner: 'banners/cat-esfihas', kind: 'esfiha' },
  941994: { slug: 'bebidas', banner: 'banners/cat-bebidas', kind: 'drink' },
};

const categories = [];
const products = [];

const allItems = new Map(snap.groups.flatMap((g) => g.itens.map((it) => [it.id, it])));
const allOptions = new Map(
  snap.groups.flatMap((g) => g.itens.flatMap((it) => (it.complementos || []).flatMap((c) => c.complements.map((o) => [o.id, o])))),
);
const renames = new Map(adj.renomearOpcoes.map((r) => [r.opcaoId, r]));
const flavorKey = (name) => clean(name).replace(/^1\/[23]\s+/, '').toLowerCase();

/** Preço da pizza inteira (1 sabor) para cada sabor, nos produtos-fonte do mesmo tamanho. */
function fullPrices(productId) {
  const map = new Map();
  for (const srcId of adj.pizzaCompleta.fontes[productId] ?? []) {
    for (const o of allItems.get(srcId).complementos[0].complements) {
      if (!o.is_invisible && !o.deleted_at) map.set(flavorKey(o.name), cents(o.price));
    }
  }
  return map;
}

function buildOptions(it, c) {
  const options = c.complements
    .filter((o) => !o.is_invisible && !o.deleted_at)
    .sort((a, b) => a.order - b.order)
    .map((o) => {
      const rename = renames.get(o.id);
      if (rename && clean(o.name) !== rename.de) throw new Error(`Renomeação desatualizada: ${o.id} ${o.name}`);
      return {
        id: String(o.id),
        name: rename ? rename.para : clean(o.name),
        description: clean(o.description),
        price: cents(o.price),
        ...(rename ? { adjustment: rename.motivo } : {}),
      };
    });
  for (const a of adj.adicionarOpcoes.filter((x) => x.grupoId === c.id)) {
    const src = allOptions.get(a.origemOpcaoId);
    const at = options.findIndex((o) => o.name === a.depoisDe);
    if (!src || at < 0) throw new Error(`Ajuste inválido: ${a.id}`);
    options.splice(at + 1, 0, {
      id: a.id,
      name: a.nome,
      description: clean(src.description),
      price: Math.round(cents(src.price) / a.divisor),
      adjustment: a.motivo,
    });
  }
  // Regra de pizza completa: guarda o preço da pizza inteira quando a fração é exatamente esse preço dividido.
  if (c.is_pizza && Number(c.max) > 1) {
    const full = fullPrices(it.id);
    for (const o of options) {
      const f = full.get(flavorKey(o.name));
      if (f !== undefined && Math.round(f / Number(c.max)) === o.price) o.fullPrice = f;
    }
  }
  return options;
}

for (const g of [...snap.groups].sort((a, b) => a.order - b.order)) {
  if (g.is_invisible) continue;
  const meta = categoryMeta[g.id];
  if (!meta) throw new Error(`Categoria sem metadados: ${g.id} ${g.name}`);
  categories.push({
    id: String(g.id),
    slug: meta.slug,
    name: clean(g.name),
    banner: meta.banner,
    kind: meta.kind,
    sourceImage: g.image,
  });
  for (const it of [...g.itens].sort((a, b) => a.order - b.order)) {
    if (it.is_invisible) continue;
    const groups = (it.complementos || [])
      .filter((c) => !c.deleted_at)
      .sort((a, b) => a.order - b.order)
      .map((c) => ({
        id: String(c.id),
        name: clean(c.name),
        code: clean(c.description),
        min: Number(c.min),
        max: Number(c.max),
        // Regra da plataforma original: em grupos "is_pizza" todos os sabores escolhidos
        // são cobrados pelo valor do sabor mais caro selecionado.
        pricing: c.is_pizza ? 'highest' : 'sum',
        // only_one = cada opção pode ser escolhida no máximo 1 vez
        uniqueChoice: Boolean(c.only_one),
        options: buildOptions(it, c),
      }));
    const isDrink = meta.kind === 'drink';
    products.push({
      id: String(it.id),
      slug: slugify(it.name),
      categoryId: String(g.id),
      name: clean(it.name),
      description: clean(it.description),
      tag: clean(it.custom_tag) || undefined,
      basePrice: cents(it.price1),
      image: isDrink ? `drinks/${it.id}` : productImages[it.id],
      kind: meta.kind,
      promotion: Boolean(it.has_promotion),
      bestSeller: Boolean(it.is_best_seller),
      strikePrice: it.strike_price ? cents(it.strike_price) : undefined,
      sourceImage: it.image,
      groups,
    });
  }
}

const header = `// ARQUIVO GERADO AUTOMATICAMENTE por scripts/build-catalog.mjs
// Fonte: docs/auditoria/instadelivery-snapshot-2026-12-11.json (cardápio oficial publicado no InstaDelivery)
// Ajustes aprovados e rastreáveis: docs/auditoria/ajustes-catalogo.json
// Valores monetários em centavos. Não edite à mão: ajuste o snapshot ou src/data/catalog.ts.
import type { Category, Product } from './types';

`;
const body =
  `export const categories: Category[] = ${JSON.stringify(categories, null, 2)};\n\n` +
  `export const products: Product[] = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync(path.join(root, 'src/data/catalog.generated.ts'), header + body);

const optionCount = products.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.options.length, 0), 0);
console.log(`Categorias: ${categories.length} | Produtos: ${products.length} | Opções/sabores: ${optionCount}`);
