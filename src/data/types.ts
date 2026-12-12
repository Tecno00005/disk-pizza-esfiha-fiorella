export type ProductKind = 'pizza' | 'esfiha' | 'drink';

export interface Category {
  id: string;
  slug: string;
  name: string;
  /** Caminho base da imagem em public/assets (sem sufixo de largura/extensão) */
  banner: string;
  kind: ProductKind;
  /** Imagem usada na plataforma anterior (apenas referência) */
  sourceImage?: string | null;
}

export interface Option {
  id: string;
  name: string;
  description: string;
  /** Preço em centavos */
  price: number;
}

export interface OptionGroup {
  id: string;
  name: string;
  /** Código interno da plataforma anterior (ex.: "M2S") — não exibido */
  code: string;
  min: number;
  max: number;
  /**
   * sum: soma preço × quantidade de cada opção.
   * highest: todos os sabores escolhidos são cobrados pelo valor do mais caro (regra de pizza).
   */
  pricing: 'sum' | 'highest';
  /** Cada opção só pode ser escolhida uma vez */
  uniqueChoice: boolean;
  options: Option[];
}

export interface Product {
  id: string;
  slug: string;
  categoryId: string;
  name: string;
  description: string;
  /** Etiqueta curta (ex.: "30 cm") */
  tag?: string;
  /** Preço base em centavos (0 quando o preço vem das opções) */
  basePrice: number;
  image?: string;
  kind: ProductKind;
  promotion: boolean;
  bestSeller: boolean;
  strikePrice?: number;
  sourceImage?: string | null;
  groups: OptionGroup[];
}

/** groupId -> optionId -> quantidade */
export type Selections = Record<string, Record<string, number>>;
