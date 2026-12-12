/**
 * CONFIGURAÇÃO COMERCIAL CENTRALIZADA — Disk Pizza & Esfiha Fiorella
 *
 * Todas as informações comerciais do site ficam aqui. Os valores abaixo foram
 * extraídos do cardápio público oficial (InstaDelivery) em 11/12/2026 — veja
 * docs/AUDITORIA.md. Itens marcados com "VALIDAR" precisam de confirmação da pizzaria.
 */

export type PaymentMethodId = 'dinheiro' | 'pix' | 'debito' | 'credito';

export interface PaymentMethod {
  id: PaymentMethodId;
  /** Nome exibido no site */
  label: string;
  /** Texto usado na mensagem do WhatsApp */
  messageLabel: string;
  description: string;
}

export interface OpeningHours {
  /** 0 = domingo ... 6 = sábado */
  day: number;
  label: string;
  /** Intervalos "HH:MM" no fuso de São Paulo. Vazio = fechado. */
  shifts: { open: string; close: string }[];
}

export const store = {
  name: 'Disk Pizza & Esfiha Fiorella',
  shortName: 'Fiorella',
  messageTitle: 'DISK PIZZA ESFIHA FIORELLA',
  segment: 'Pizza & Esfiha',
  welcomeMessage: 'Seja bem vindo(a) a Disk Pizza & Esfiha Fiorella. Faça seu pedido abaixo!',

  /** WhatsApp oficial que RECEBE os pedidos (formato internacional, só dígitos). */
  whatsapp: '5542999711898',
  whatsappDisplay: '(42) 99971-1898',
  /** Telefone cadastrado na plataforma anterior. */
  phone: '5542991657562',
  phoneDisplay: '(42) 99165-7562',

  address: {
    street: 'R. Maria Carvalho, 257',
    city: 'Imbituva',
    state: 'PR',
    full: 'R. Maria Carvalho, 257 - Imbituva/PR',
  },

  timezone: 'America/Sao_Paulo',

  /** Tempo de entrega em minutos (faixa informada pelo proprietário em 12/12/2026; a plataforma anterior mostrava só 40). */
  estimatedDeliveryMinutes: { min: 40, max: 60 },

  /** Avaliação média exibida na plataforma anterior. */
  rating: 5.0,

  /** Pedido mínimo em centavos (0 = sem mínimo). */
  minimumOrder: 0,

  delivery: {
    /** Taxa fixa de entrega em centavos (plataforma anterior: "Taxa fixa R$ 7,00"). */
    fixedFee: 700,
    /**
     * Tabela opcional de bairros. Se preenchida, o cliente escolhe o bairro numa lista
     * e a taxa do bairro substitui a taxa fixa. A plataforma anterior NÃO possui tabela.
     * Exemplo: [{ name: 'Centro', fee: 700 }]
     */
    neighborhoods: [] as { name: string; fee: number }[],
    /** Cidade atendida (a plataforma anterior não cadastra outras cidades). */
    city: 'Imbituva',
  },

  /** Retirada no balcão — DESATIVADA na plataforma anterior (take_out = 0). */
  pickupEnabled: false,

  /**
   * Se true, o pedido pode ser montado a qualquer hora, mas o envio pelo WhatsApp só é liberado no
   * horário de funcionamento — mesmo comportamento da plataforma anterior. Ativado em 11/12/2026,
   * junto com a correção do horário de quinta-feira.
   */
  blockOrdersWhenClosed: true,

  paymentMethods: [
    { id: 'dinheiro', label: 'Dinheiro', messageLabel: 'Dinheiro', description: 'Pague na entrega. Informe se precisa de troco.' },
    { id: 'pix', label: 'Pix', messageLabel: 'PIX', description: 'A chave Pix é exibida após o envio do pedido.' },
    { id: 'debito', label: 'Cartão de débito', messageLabel: 'Cartão de débito — Maquininha', description: 'Maquininha levada pelo entregador.' },
    { id: 'credito', label: 'Cartão de crédito', messageLabel: 'Cartão de crédito — Maquininha', description: 'Maquininha levada pelo entregador.' },
  ] satisfies PaymentMethod[],

  /**
   * Dados Pix publicados na plataforma anterior. VALIDAR com a pizzaria antes de divulgar.
   * Deixe `key` vazio para ocultar a chave e o QR Code.
   */
  pix: {
    key: '19073381000167',
    keyType: 'CNPJ' as const,
    keyDisplay: '19.073.381/0001-67',
    receiverName: 'Luiz Odirlei de Oliveira',
    receiverCity: 'IMBITUVA',
  },

  /**
   * Horários de funcionamento (fuso de São Paulo).
   * Quinta-feira estava cadastrada como 00:00–23:59 na plataforma anterior; corrigida para 18:30–23:00
   * conforme confirmação do responsável em 11/12/2026.
   */
  openingHours: [
    { day: 0, label: 'Domingo', shifts: [] },
    { day: 1, label: 'Segunda', shifts: [] },
    { day: 2, label: 'Terça', shifts: [{ open: '18:30', close: '23:00' }] },
    { day: 3, label: 'Quarta', shifts: [{ open: '18:30', close: '23:00' }] },
    { day: 4, label: 'Quinta', shifts: [{ open: '18:30', close: '23:00' }] },
    { day: 5, label: 'Sexta', shifts: [{ open: '18:30', close: '23:00' }] },
    { day: 6, label: 'Sábado', shifts: [{ open: '18:00', close: '23:00' }] },
  ] satisfies OpeningHours[],

  /** Redes sociais — não cadastradas na plataforma anterior. */
  social: {
    instagram: '',
    facebook: '',
  },

  siteUrl: 'https://tecno00005.github.io/disk-pizza-esfiha-fiorella/',
} as const;

export type Store = typeof store;

/** Tempo de entrega curto ("40–60 min") e por extenso ("40 a 60 minutos"). */
export const deliveryTime = {
  short: `${store.estimatedDeliveryMinutes.min}–${store.estimatedDeliveryMinutes.max} min`,
  long: `${store.estimatedDeliveryMinutes.min} a ${store.estimatedDeliveryMinutes.max} minutos`,
};
