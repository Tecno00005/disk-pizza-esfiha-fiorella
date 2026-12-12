// ARQUIVO GERADO AUTOMATICAMENTE por scripts/build-catalog.mjs
// Fonte: docs/auditoria/instadelivery-snapshot-2026-12-11.json (cardápio oficial publicado no InstaDelivery)
// Ajustes aprovados e rastreáveis: docs/auditoria/ajustes-catalogo.json
// Valores monetários em centavos. Não edite à mão: ajuste o snapshot ou src/data/catalog.ts.
import type { Category, Product } from './types';

export const categories: Category[] = [
  {
    "id": "943536",
    "slug": "pizzas-salgadas",
    "name": "PIZZAS SALGADAS",
    "banner": "banners/cat-salgadas",
    "kind": "pizza",
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/groups/177375977369b96d1dbb47f.jpeg"
  },
  {
    "id": "943537",
    "slug": "pizzas-meio-a-meio",
    "name": "PIZZAS MEIO A MEIO",
    "banner": "banners/cat-meio-a-meio",
    "kind": "pizza",
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/groups/177375977869b96d22ad0df.jpeg"
  },
  {
    "id": "943513",
    "slug": "pizzas-doces",
    "name": "PIZZAS DOCES",
    "banner": "banners/cat-doces",
    "kind": "pizza",
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/groups/177375984169b96d61a6660.jpeg"
  },
  {
    "id": "941986",
    "slug": "esfihas",
    "name": "ESFIHAS",
    "banner": "banners/cat-esfihas",
    "kind": "esfiha",
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/groups/177366640269b80062c51c6.jpeg"
  },
  {
    "id": "941994",
    "slug": "bebidas",
    "name": "BEBIDAS",
    "banner": "banners/cat-bebidas",
    "kind": "drink",
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/groups/177366642069b80074bea2e.jpeg"
  }
];

export const products: Product[] = [
  {
    "id": "5387548",
    "slug": "pizza-media-salgada-1-sabor",
    "categoryId": "943536",
    "name": "Pizza Média Salgada - 1 Sabor",
    "description": "Escolha sua Pizza!",
    "tag": "30 cm",
    "basePrice": 0,
    "image": "products/pizza-media-salgada",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/CpE9sfGW00HM1XqFnGlhZt5wDRaeHAG2Ji3PZ3Lh.jpg",
    "groups": [
      {
        "id": "1200208",
        "name": "Escolha sua Pizza!",
        "code": "M1S Salgada",
        "min": 1,
        "max": 1,
        "pricing": "sum",
        "uniqueChoice": false,
        "options": [
          {
            "id": "9816254",
            "name": "Peruana",
            "description": "Mussarela, atum, ervilha, cebola e azeitona.",
            "price": 5200
          },
          {
            "id": "9816255",
            "name": "Atum",
            "description": "Mussarela, atum, cebola, azeitona e orégano.",
            "price": 4800
          },
          {
            "id": "9816256",
            "name": "Estilo do Chefe",
            "description": "Mussarela, molho de pimenta, lombo, cheddar e pimentão.",
            "price": 5200
          },
          {
            "id": "9816257",
            "name": "Siciliana",
            "description": "Mussarela, champignon, bacon, cheddar e orégano.",
            "price": 5600
          },
          {
            "id": "9816258",
            "name": "Moda Caipira",
            "description": "Mussarela, milho, frango, tomate e orégano.",
            "price": 4800
          },
          {
            "id": "9816259",
            "name": "Alho e Óleo",
            "description": "Mussarela, alho, óleo, orégano e azeitona.",
            "price": 4500
          },
          {
            "id": "9816260",
            "name": "Lombo com Cheddar",
            "description": "Mussarela, lombo, cheddar e orégano.",
            "price": 5200
          },
          {
            "id": "9816261",
            "name": "À Moda",
            "description": "Mussarela, presunto, ovos, calabresa e palmito.",
            "price": 5600
          },
          {
            "id": "9816262",
            "name": "Inglesa",
            "description": "Mussarela, calabresa, palmito, cebola, milho e ervilha.",
            "price": 5600
          },
          {
            "id": "9816263",
            "name": "Paulista",
            "description": "Mussarela, milho, palmito, ervilha, tomate e champignon.",
            "price": 5200
          },
          {
            "id": "9816264",
            "name": "Vegetariana",
            "description": "Mussarela, palmito, milho, ervilha, tomate e orégano.",
            "price": 4800
          },
          {
            "id": "9816265",
            "name": "Tivoli",
            "description": "Mussarela, presunto, milho, tomate, cebola, ovos e manjericão.",
            "price": 5600
          },
          {
            "id": "9816266",
            "name": "Americana",
            "description": "Mussarela, rodelas de tomate, calabresa, bacon e cebola.",
            "price": 5600
          },
          {
            "id": "9816267",
            "name": "Romana",
            "description": "Mussarela, tomate, parmesão e orégano.",
            "price": 4600
          },
          {
            "id": "9816268",
            "name": "Magnífica",
            "description": "Mussarela, tomate, bacon, ovos, parmesão e catupiry.",
            "price": 5600
          },
          {
            "id": "9816269",
            "name": "Queijo",
            "description": "Mussarela, molho de tomate, orégano e azeitona.",
            "price": 4200
          },
          {
            "id": "9816270",
            "name": "Queijo Crocante",
            "description": "Mussarela, molho de tomate, batata palha e orégano.",
            "price": 4600
          },
          {
            "id": "9816271",
            "name": "3 Queijos",
            "description": "Mussarela, catupiry, provolone, orégano e azeitona.",
            "price": 5200
          },
          {
            "id": "9816272",
            "name": "4 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão e orégano.",
            "price": 5600
          },
          {
            "id": "9816273",
            "name": "6 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão, cheddar e gorgonzola.",
            "price": 5800
          },
          {
            "id": "9816274",
            "name": "Baiana",
            "description": "Mussarela, calabresa, ovos, cebola, pimenta calabresa e orégano.",
            "price": 4800
          },
          {
            "id": "9816275",
            "name": "Calabresa",
            "description": "Mussarela, calabresa fatiada, cebola e orégano.",
            "price": 4200
          },
          {
            "id": "9816276",
            "name": "Calabresa com Cheddar",
            "description": "Mussarela, calabresa fatiada e cheddar.",
            "price": 4600
          },
          {
            "id": "9816277",
            "name": "Calabresa com Catupiry",
            "description": "Mussarela, calabresa fatiada e catupiry.",
            "price": 4600
          },
          {
            "id": "9816278",
            "name": "Presunto",
            "description": "Mussarela, presunto, ervilha e orégano.",
            "price": 3800
          },
          {
            "id": "9816279",
            "name": "Marguerita",
            "description": "Mussarela, presunto, tomate, parmesão e manjericão.",
            "price": 4200
          },
          {
            "id": "9816280",
            "name": "Eldorado",
            "description": "Mussarela, presunto, bacon, milho e orégano.",
            "price": 5800,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9816281",
            "name": "Portuguesa",
            "description": "Mussarela, presunto, ovos, cebola e azeitona.",
            "price": 4600
          },
          {
            "id": "9816282",
            "name": "Portuguesa Especial",
            "description": "Mussarela, presunto, ovos, ervilha, palmito e catupiry.",
            "price": 5200
          },
          {
            "id": "9816283",
            "name": "Tropical",
            "description": "Mussarela, presunto, calabresa, palmito e orégano.",
            "price": 4600
          },
          {
            "id": "9816284",
            "name": "Frango",
            "description": "Mussarela, frango e orégano.",
            "price": 4200
          },
          {
            "id": "9816285",
            "name": "Frango com Cheddar",
            "description": "Mussarela, frango, cheddar e orégano.",
            "price": 4600
          },
          {
            "id": "9816286",
            "name": "Frango com Catupiry",
            "description": "Mussarela, frango, catupiry e orégano.",
            "price": 4600
          },
          {
            "id": "9816287",
            "name": "Frango Cremoso",
            "description": "Mussarela, frango, requeijão e orégano.",
            "price": 5200
          },
          {
            "id": "9816288",
            "name": "Frango com Bacon",
            "description": "Mussarela, frango, bacon, orégano e azeitona.",
            "price": 5200
          },
          {
            "id": "9816289",
            "name": "Preferida",
            "description": "Mussarela, bacon, tomate, catupiry e parmesão.",
            "price": 5600
          },
          {
            "id": "9816290",
            "name": "Bacon",
            "description": "Mussarela, bacon, orégano e azeitona.",
            "price": 4600
          },
          {
            "id": "9816291",
            "name": "Xizi",
            "description": "Mussarela, bacon, catupiry e batata palha.",
            "price": 5600
          },
          {
            "id": "9816292",
            "name": "Bacon com Ovos",
            "description": "Mussarela, bacon, ovos e orégano.",
            "price": 4800
          },
          {
            "id": "9816293",
            "name": "Pizzaiolo",
            "description": "Mussarela, bacon, calabresa e catupiry.",
            "price": 5200,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9816294",
            "name": "Francesa",
            "description": "Mussarela, palmito, ervilha, ovos, cebola e orégano.",
            "price": 4600
          },
          {
            "id": "9816295",
            "name": "Cracóvia",
            "description": "Mussarela, cracóvia, ovos, bacon, palmito e cheddar.",
            "price": 5200
          },
          {
            "id": "9816296",
            "name": "Strogonoff de Carne",
            "description": "Mussarela, strogonoff de carne e batata palha.",
            "price": 5800
          },
          {
            "id": "9816297",
            "name": "Strogonoff de Frango",
            "description": "Mussarela, strogonoff de frango e orégano.",
            "price": 5600
          },
          {
            "id": "9816298",
            "name": "Fratelo (Da Casa)",
            "description": "Mussarela, mignon em cubos acebolado, cheddar e molho barbecue.",
            "price": 7600
          },
          {
            "id": "9816299",
            "name": "Pizza Fiorella",
            "description": "Mussarela, frango, bacon, catupiry e batata palha.",
            "price": 5800
          },
          {
            "id": "9816300",
            "name": "Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, bacon, calabresa, catupiry e batata palha.",
            "price": 6600
          },
          {
            "id": "9816301",
            "name": "Nova Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, tomate, frango, calabresa, bacon e cheddar.",
            "price": 6600
          }
        ]
      }
    ]
  },
  {
    "id": "5387550",
    "slug": "pizza-grande-salgada-1-sabor",
    "categoryId": "943536",
    "name": "Pizza Grande Salgada - 1 Sabor",
    "description": "Escolha seu sabor",
    "tag": "35 cm",
    "basePrice": 0,
    "image": "products/pizza-grande-salgada",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177384240669baafe6098b3.jpeg",
    "groups": [
      {
        "id": "1200209",
        "name": "Escolha sua Pizza!",
        "code": "G1S Salgada",
        "min": 1,
        "max": 1,
        "pricing": "sum",
        "uniqueChoice": false,
        "options": [
          {
            "id": "9816302",
            "name": "Peruana",
            "description": "Mussarela, atum, ervilha, cebola e azeitona.",
            "price": 6600
          },
          {
            "id": "9816303",
            "name": "Atum",
            "description": "Mussarela, atum, cebola, azeitona e orégano.",
            "price": 6200
          },
          {
            "id": "9816304",
            "name": "Estilo do Chefe",
            "description": "Mussarela, molho de pimenta, lombo, cheddar e pimentão.",
            "price": 6600
          },
          {
            "id": "9816305",
            "name": "Siciliana",
            "description": "Mussarela, champignon, bacon, cheddar e orégano.",
            "price": 6800
          },
          {
            "id": "9816306",
            "name": "Moda Caipira",
            "description": "Mussarela, milho, frango, tomate e orégano.",
            "price": 6600
          },
          {
            "id": "9816307",
            "name": "Alho e Óleo",
            "description": "Mussarela, alho, óleo, orégano e azeitona.",
            "price": 5800
          },
          {
            "id": "9816308",
            "name": "Lombo com Cheddar",
            "description": "Mussarela, lombo, cheddar e orégano.",
            "price": 6200
          },
          {
            "id": "9816309",
            "name": "À Moda",
            "description": "Mussarela, presunto, ovos, calabresa e palmito.",
            "price": 6400
          },
          {
            "id": "9816310",
            "name": "Inglesa",
            "description": "Mussarela, calabresa, palmito, cebola, milho e ervilha.",
            "price": 6600
          },
          {
            "id": "9816311",
            "name": "Paulista",
            "description": "Mussarela, milho, palmito, ervilha, tomate e champignon.",
            "price": 6400
          },
          {
            "id": "9816312",
            "name": "Vegetariana",
            "description": "Mussarela, palmito, milho, ervilha, tomate e orégano.",
            "price": 6200
          },
          {
            "id": "9816313",
            "name": "Tivoli",
            "description": "Mussarela, presunto, milho, tomate, cebola, ovos e manjericão.",
            "price": 6200
          },
          {
            "id": "9816314",
            "name": "Americana",
            "description": "Mussarela, rodelas de tomate, calabresa, bacon e cebola.",
            "price": 6800
          },
          {
            "id": "9816315",
            "name": "Romana",
            "description": "Mussarela, tomate, parmesão e orégano.",
            "price": 5800
          },
          {
            "id": "9816316",
            "name": "Magnífica",
            "description": "Mussarela, tomate, bacon, ovos, parmesão e catupiry.",
            "price": 6800
          },
          {
            "id": "9816317",
            "name": "Queijo",
            "description": "Mussarela, molho de tomate, orégano e azeitona.",
            "price": 6200
          },
          {
            "id": "9816318",
            "name": "Queijo Crocante",
            "description": "Mussarela, molho de tomate, batata palha e orégano.",
            "price": 6400
          },
          {
            "id": "9816319",
            "name": "3 Queijos",
            "description": "Mussarela, catupiry, provolone, orégano e azeitona.",
            "price": 6600
          },
          {
            "id": "9816320",
            "name": "4 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão e orégano.",
            "price": 6800
          },
          {
            "id": "9816321",
            "name": "6 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão, cheddar e gorgonzola.",
            "price": 7200
          },
          {
            "id": "9816322",
            "name": "Baiana",
            "description": "Mussarela, calabresa, ovos, cebola, pimenta calabresa e orégano.",
            "price": 6200
          },
          {
            "id": "9816323",
            "name": "Calabresa",
            "description": "Mussarela, calabresa fatiada, cebola e orégano.",
            "price": 5800
          },
          {
            "id": "9816324",
            "name": "Calabresa com Cheddar",
            "description": "Mussarela, calabresa fatiada e cheddar.",
            "price": 6200
          },
          {
            "id": "9816325",
            "name": "Calabresa com Catupiry",
            "description": "Mussarela, calabresa fatiada e catupiry.",
            "price": 6200
          },
          {
            "id": "9816326",
            "name": "Presunto",
            "description": "Mussarela, presunto, ervilha e orégano.",
            "price": 5800
          },
          {
            "id": "9816327",
            "name": "Marguerita",
            "description": "Mussarela, presunto, tomate, parmesão e manjericão.",
            "price": 6200
          },
          {
            "id": "9816328",
            "name": "Eldorado",
            "description": "Mussarela, presunto, bacon, milho e orégano.",
            "price": 6800,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9816329",
            "name": "Portuguesa",
            "description": "Mussarela, presunto, ovos, cebola e azeitona.",
            "price": 6200
          },
          {
            "id": "9816330",
            "name": "Portuguesa Especial",
            "description": "Mussarela, presunto, ovos, ervilha, palmito e catupiry.",
            "price": 6600
          },
          {
            "id": "9816331",
            "name": "Tropical",
            "description": "Mussarela, presunto, calabresa, palmito e orégano.",
            "price": 6600
          },
          {
            "id": "9816332",
            "name": "Frango",
            "description": "Mussarela, frango e orégano.",
            "price": 5800
          },
          {
            "id": "9816333",
            "name": "Frango com Cheddar",
            "description": "Mussarela, frango, cheddar e orégano.",
            "price": 6600
          },
          {
            "id": "9816334",
            "name": "Frango com Catupiry",
            "description": "Mussarela, frango, catupiry e orégano.",
            "price": 6600
          },
          {
            "id": "9816335",
            "name": "Frango Cremoso",
            "description": "Mussarela, frango, requeijão e orégano.",
            "price": 7200
          },
          {
            "id": "9816336",
            "name": "Frango com Bacon",
            "description": "Mussarela, frango, bacon, orégano e azeitona.",
            "price": 6800
          },
          {
            "id": "9816337",
            "name": "Preferida",
            "description": "Mussarela, bacon, tomate, catupiry e parmesão.",
            "price": 7200
          },
          {
            "id": "9816338",
            "name": "Bacon",
            "description": "Mussarela, bacon, orégano e azeitona.",
            "price": 6600
          },
          {
            "id": "9816339",
            "name": "Xizi",
            "description": "Mussarela, bacon, catupiry e batata palha.",
            "price": 7200
          },
          {
            "id": "9816340",
            "name": "Bacon com Ovos",
            "description": "Mussarela, bacon, ovos e orégano.",
            "price": 6600
          },
          {
            "id": "9816341",
            "name": "Pizzaiolo",
            "description": "Mussarela, bacon, calabresa e catupiry.",
            "price": 6800,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9816342",
            "name": "Francesa",
            "description": "Mussarela, palmito, ervilha, ovos, cebola e orégano.",
            "price": 5800
          },
          {
            "id": "9816343",
            "name": "Cracóvia",
            "description": "Mussarela, cracóvia, ovos, bacon, palmito e cheddar.",
            "price": 6800
          },
          {
            "id": "9816344",
            "name": "Strogonoff de Carne",
            "description": "Mussarela, strogonoff de carne e batata palha.",
            "price": 7600
          },
          {
            "id": "9816345",
            "name": "Strogonoff de Frango",
            "description": "Mussarela, strogonoff de frango e orégano.",
            "price": 7400
          },
          {
            "id": "9816346",
            "name": "Fratelo (Da Casa)",
            "description": "Mussarela, mignon em cubos acebolado, cheddar e molho barbecue.",
            "price": 8600
          },
          {
            "id": "9816347",
            "name": "Pizza Fiorella",
            "description": "Mussarela, frango, bacon, catupiry e batata palha.",
            "price": 7200
          },
          {
            "id": "9816348",
            "name": "Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, bacon, calabresa, catupiry e batata palha.",
            "price": 7600
          },
          {
            "id": "9816349",
            "name": "Nova Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, tomate, frango, calabresa, bacon e cheddar.",
            "price": 7600
          }
        ]
      }
    ]
  },
  {
    "id": "5387549",
    "slug": "pizza-media-2-sabores",
    "categoryId": "943537",
    "name": "Pizza Média - 2 Sabores",
    "description": "Escolha sua Pizza!",
    "tag": "30 cm",
    "basePrice": 0,
    "image": "products/pizza-media-2-sabores",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/WmA8Lcv8YllrllscuTCESW2bxXGikgLSW1vGgnXm.jpg",
    "groups": [
      {
        "id": "1198936",
        "name": "Escolha sua Pizza!",
        "code": "M2S",
        "min": 2,
        "max": 2,
        "pricing": "highest",
        "uniqueChoice": true,
        "options": [
          {
            "id": "9807395",
            "name": "1/2 Peruana",
            "description": "Mussarela, atum, ervilha, cebola e azeitona.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807396",
            "name": "1/2 Atum",
            "description": "Mussarela, atum, cebola, azeitona e orégano.",
            "price": 2400,
            "fullPrice": 4800
          },
          {
            "id": "9807397",
            "name": "1/2 Estilo do Chefe",
            "description": "Mussarela, molho de pimenta, lombo, cheddar e pimentão.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807398",
            "name": "1/2 Siciliana",
            "description": "Mussarela, champignon, bacon, cheddar e orégano.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807399",
            "name": "1/2 Moda Caipira",
            "description": "Mussarela, milho, frango, tomate e orégano.",
            "price": 2400,
            "fullPrice": 4800
          },
          {
            "id": "9807400",
            "name": "1/2 Alho e Óleo",
            "description": "Mussarela, alho, óleo, orégano e azeitona.",
            "price": 2250,
            "fullPrice": 4500
          },
          {
            "id": "9807401",
            "name": "1/2 Lombo com Cheddar",
            "description": "Mussarela, lombo, cheddar e orégano.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807402",
            "name": "1/2 À Moda",
            "description": "Mussarela, presunto, ovos, calabresa e palmito.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807403",
            "name": "1/2 Inglesa",
            "description": "Mussarela, calabresa, palmito, cebola, milho e ervilha.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807404",
            "name": "1/2 Paulista",
            "description": "Mussarela, milho, palmito, ervilha, tomate e champignon.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807405",
            "name": "1/2 Vegetariana",
            "description": "Mussarela, palmito, milho, ervilha, tomate e orégano.",
            "price": 2400,
            "fullPrice": 4800
          },
          {
            "id": "9807406",
            "name": "1/2 Tivoli",
            "description": "Mussarela, presunto, milho, tomate, cebola, ovos e manjericão.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807407",
            "name": "1/2 Americana",
            "description": "Mussarela, rodelas de tomate, calabresa, bacon e cebola.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807408",
            "name": "1/2 Romana",
            "description": "Mussarela, tomate, parmesão e orégano.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807409",
            "name": "1/2 Magnífica",
            "description": "Mussarela, tomate, bacon, ovos, parmesão e catupiry.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807410",
            "name": "1/2 Queijo",
            "description": "Mussarela, molho de tomate, orégano e azeitona.",
            "price": 2100,
            "fullPrice": 4200
          },
          {
            "id": "9807411",
            "name": "1/2 Queijo Crocante",
            "description": "Mussarela, molho de tomate, batata palha e orégano.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807412",
            "name": "1/2 3 Queijos",
            "description": "Mussarela, catupiry, provolone, orégano e azeitona.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807413",
            "name": "1/2 4 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão e orégano.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807414",
            "name": "1/2 6 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão, cheddar e gorgonzola.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807415",
            "name": "1/2 Baiana",
            "description": "Mussarela, calabresa, ovos, cebola, pimenta calabresa e orégano.",
            "price": 2400,
            "fullPrice": 4800
          },
          {
            "id": "9807416",
            "name": "1/2 Calabresa",
            "description": "Mussarela, calabresa fatiada, cebola e orégano.",
            "price": 2100,
            "fullPrice": 4200
          },
          {
            "id": "9807417",
            "name": "1/2 Calabresa com Cheddar",
            "description": "Mussarela, calabresa fatiada e cheddar.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807418",
            "name": "1/2 Calabresa com Catupiry",
            "description": "Mussarela, calabresa fatiada e catupiry.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807419",
            "name": "1/2 Presunto",
            "description": "Mussarela, presunto, ervilha e orégano.",
            "price": 1900,
            "fullPrice": 3800
          },
          {
            "id": "9807420",
            "name": "1/2 Marguerita",
            "description": "Mussarela, presunto, tomate, parmesão e manjericão.",
            "price": 2100,
            "fullPrice": 4200
          },
          {
            "id": "9807421",
            "name": "1/2 Eldorado",
            "description": "Mussarela, presunto, bacon, milho e orégano.",
            "price": 2900,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807422",
            "name": "1/2 Portuguesa",
            "description": "Mussarela, presunto, ovos, cebola e azeitona.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807423",
            "name": "1/2 Portuguesa Especial",
            "description": "Mussarela, presunto, ovos, ervilha, palmito e catupiry.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807424",
            "name": "1/2 Tropical",
            "description": "Mussarela, presunto, calabresa, palmito e orégano.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807425",
            "name": "1/2 Frango",
            "description": "Mussarela, frango e orégano.",
            "price": 2100,
            "fullPrice": 4200
          },
          {
            "id": "9807426",
            "name": "1/2 Frango com Cheddar",
            "description": "Mussarela, frango, cheddar e orégano.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807427",
            "name": "1/2 Frango com Catupiry",
            "description": "Mussarela, frango, catupiry e orégano.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807428",
            "name": "1/2 Frango Cremoso",
            "description": "Mussarela, frango, requeijão e orégano.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807429",
            "name": "1/2 Frango com Bacon",
            "description": "Mussarela, frango, bacon, orégano e azeitona.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807430",
            "name": "1/2 Preferida",
            "description": "Mussarela, bacon, tomate, catupiry e parmesão.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807431",
            "name": "1/2 Bacon",
            "description": "Mussarela, bacon, orégano e azeitona.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807432",
            "name": "1/2 Xizi",
            "description": "Mussarela, bacon, catupiry e batata palha.",
            "price": 2600
          },
          {
            "id": "9807433",
            "name": "1/2 Bacon com Ovos",
            "description": "Mussarela, bacon, ovos e orégano.",
            "price": 2400,
            "fullPrice": 4800
          },
          {
            "id": "9807434",
            "name": "1/2 Pizzaiolo",
            "description": "Mussarela, bacon, calabresa e catupiry.",
            "price": 2600,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807435",
            "name": "1/2 Francesa",
            "description": "Mussarela, palmito, ervilha, ovos, cebola e orégano.",
            "price": 2300,
            "fullPrice": 4600
          },
          {
            "id": "9807436",
            "name": "1/2 Cracóvia",
            "description": "Mussarela, cracóvia, ovos, bacon, palmito e cheddar.",
            "price": 2600,
            "fullPrice": 5200
          },
          {
            "id": "9807437",
            "name": "1/2 Strogonoff de Carne",
            "description": "Mussarela, strogonoff de carne e batata palha.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807438",
            "name": "1/2 Strogonoff de Frango",
            "description": "Mussarela, strogonoff de frango e orégano.",
            "price": 2800,
            "fullPrice": 5600
          },
          {
            "id": "9807439",
            "name": "1/2 Fratelo (Da Casa)",
            "description": "Mussarela, mignon em cubos acebolado, cheddar e molho barbecue.",
            "price": 3800,
            "fullPrice": 7600
          },
          {
            "id": "9807440",
            "name": "1/2 Pizza Fiorella",
            "description": "Mussarela, frango, bacon, catupiry e batata palha.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807441",
            "name": "1/2 Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, bacon, calabresa, catupiry e batata palha.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807442",
            "name": "1/2 Nova Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, tomate, frango, calabresa, bacon e cheddar.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807443",
            "name": "1/2 Brigadeiro",
            "description": "Mussarela, chocolate, granulado e leite condensado.",
            "price": 2800
          },
          {
            "id": "9807444",
            "name": "1/2 Prestígio",
            "description": "Mussarela, chocolate, coco e leite condensado.",
            "price": 2800
          },
          {
            "id": "9807445",
            "name": "1/2 Banana",
            "description": "Mussarela, banana, canela e leite condensado.",
            "price": 0
          },
          {
            "id": "9807446",
            "name": "1/2 Crocante",
            "description": "Mussarela, amendoim, chocolate e leite condensado.",
            "price": 2800
          },
          {
            "id": "9863828",
            "name": "1/2 Banana Nevada",
            "description": "Mussarela, banana, chocolate branco",
            "price": 2800,
            "adjustment": "Padronização da fração (Média 2 Sabores). Receita e preço inalterados."
          }
        ]
      }
    ]
  },
  {
    "id": "5387551",
    "slug": "pizza-grande-2-sabores",
    "categoryId": "943537",
    "name": "Pizza Grande - 2 Sabores",
    "description": "Escolha sua Pizza!",
    "tag": "35 cm",
    "basePrice": 0,
    "image": "products/pizza-grande-2-sabores",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/U4OCTUSJpbYppIy4S8gFQqRZ8Mkx8DGt4QJY7NYu.png",
    "groups": [
      {
        "id": "1198937",
        "name": "Escolha sua Pizza!",
        "code": "G2S",
        "min": 2,
        "max": 2,
        "pricing": "highest",
        "uniqueChoice": true,
        "options": [
          {
            "id": "9807447",
            "name": "1/2 Peruana",
            "description": "Mussarela, atum, ervilha, cebola e azeitona.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807448",
            "name": "1/2 Atum",
            "description": "Mussarela, atum, cebola, azeitona e orégano.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807449",
            "name": "1/2 Estilo do Chefe",
            "description": "Mussarela, molho de pimenta, lombo, cheddar e pimentão.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807450",
            "name": "1/2 Siciliana",
            "description": "Mussarela, champignon, bacon, cheddar e orégano.",
            "price": 3400,
            "fullPrice": 6800
          },
          {
            "id": "9807451",
            "name": "1/2 Moda Caipira",
            "description": "Mussarela, milho, frango, tomate e orégano.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807452",
            "name": "1/2 Alho e Óleo",
            "description": "Mussarela, alho, óleo, orégano e azeitona.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807453",
            "name": "1/2 Lombo com Cheddar",
            "description": "Mussarela, lombo, cheddar e orégano.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807454",
            "name": "1/2 À Moda",
            "description": "Mussarela, presunto, ovos, calabresa e palmito.",
            "price": 3200,
            "fullPrice": 6400
          },
          {
            "id": "9807455",
            "name": "1/2 Inglesa",
            "description": "Mussarela, calabresa, palmito, cebola, milho e ervilha.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807456",
            "name": "1/2 Paulista",
            "description": "Mussarela, milho, palmito, ervilha, tomate e champignon.",
            "price": 3200,
            "fullPrice": 6400
          },
          {
            "id": "9807457",
            "name": "1/2 Vegetariana",
            "description": "Mussarela, palmito, milho, ervilha, tomate e orégano.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807458",
            "name": "1/2 Tivoli",
            "description": "Mussarela, presunto, milho, tomate, cebola, ovos e manjericão.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807459",
            "name": "1/2 Americana",
            "description": "Mussarela, rodelas de tomate, calabresa, bacon e cebola.",
            "price": 3400,
            "fullPrice": 6800
          },
          {
            "id": "9807460",
            "name": "1/2 Romana",
            "description": "Mussarela, tomate, parmesão e orégano.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807461",
            "name": "1/2 Magnífica",
            "description": "Mussarela, tomate, bacon, ovos, parmesão e catupiry.",
            "price": 3400,
            "fullPrice": 6800
          },
          {
            "id": "9807462",
            "name": "1/2 Queijo",
            "description": "Mussarela, molho de tomate, orégano e azeitona.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807463",
            "name": "1/2 Queijo Crocante",
            "description": "Mussarela, molho de tomate, batata palha e orégano.",
            "price": 3200,
            "fullPrice": 6400
          },
          {
            "id": "9807464",
            "name": "1/2 3 Queijos",
            "description": "Mussarela, catupiry, provolone, orégano e azeitona.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807465",
            "name": "1/2 4 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão e orégano.",
            "price": 3400,
            "fullPrice": 6800
          },
          {
            "id": "9807466",
            "name": "1/2 6 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão, cheddar e gorgonzola.",
            "price": 3600,
            "fullPrice": 7200
          },
          {
            "id": "9807467",
            "name": "1/2 Baiana",
            "description": "Mussarela, calabresa, ovos, cebola, pimenta calabresa e orégano.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807468",
            "name": "1/2 Calabresa",
            "description": "Mussarela, calabresa fatiada, cebola e orégano.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807469",
            "name": "1/2 Calabresa com Cheddar",
            "description": "Mussarela, calabresa fatiada e cheddar.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807470",
            "name": "1/2 Calabresa com Catupiry",
            "description": "Mussarela, calabresa fatiada e catupiry.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807471",
            "name": "1/2 Presunto",
            "description": "Mussarela, presunto, ervilha e orégano.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807472",
            "name": "1/2 Marguerita",
            "description": "Mussarela, presunto, tomate, parmesão e manjericão.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807473",
            "name": "1/2 Eldorado",
            "description": "Mussarela, presunto, bacon, milho e orégano.",
            "price": 3400,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807474",
            "name": "1/2 Portuguesa",
            "description": "Mussarela, presunto, ovos, cebola e azeitona.",
            "price": 3100,
            "fullPrice": 6200
          },
          {
            "id": "9807475",
            "name": "1/2 Portuguesa Especial",
            "description": "Mussarela, presunto, ovos, ervilha, palmito e catupiry.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807476",
            "name": "1/2 Tropical",
            "description": "Mussarela, presunto, calabresa, palmito e orégano.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807477",
            "name": "1/2 Frango",
            "description": "Mussarela, frango e orégano.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807478",
            "name": "1/2 Frango com Cheddar",
            "description": "Mussarela, frango, cheddar e orégano.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807479",
            "name": "1/2 Frango com Catupiry",
            "description": "Mussarela, frango, catupiry e orégano.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807480",
            "name": "1/2 Frango Cremoso",
            "description": "Mussarela, frango, requeijão e orégano.",
            "price": 3600,
            "fullPrice": 7200
          },
          {
            "id": "9807481",
            "name": "1/2 Frango com Bacon",
            "description": "Mussarela, frango, bacon, orégano e azeitona.",
            "price": 3400,
            "fullPrice": 6800
          },
          {
            "id": "9807482",
            "name": "1/2 Preferida",
            "description": "Mussarela, bacon, tomate, catupiry e parmesão.",
            "price": 3600,
            "fullPrice": 7200
          },
          {
            "id": "9807483",
            "name": "1/2 Bacon",
            "description": "Mussarela, bacon, orégano e azeitona.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807484",
            "name": "1/2 Xizi",
            "description": "Mussarela, bacon, catupiry e batata palha.",
            "price": 3600,
            "fullPrice": 7200
          },
          {
            "id": "9807485",
            "name": "1/2 Bacon com Ovos",
            "description": "Mussarela, bacon, ovos e orégano.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807486",
            "name": "1/2 Pizzaiolo",
            "description": "Mussarela, bacon, calabresa e catupiry.",
            "price": 3400,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807487",
            "name": "1/2 Francesa",
            "description": "Mussarela, palmito, ervilha, ovos, cebola e orégano.",
            "price": 2900,
            "fullPrice": 5800
          },
          {
            "id": "9807488",
            "name": "1/2 Cracóvia",
            "description": "Mussarela, cracóvia, ovos, bacon, palmito e cheddar.",
            "price": 3400,
            "fullPrice": 6800
          },
          {
            "id": "9807489",
            "name": "1/2 Strogonoff de Carne",
            "description": "Mussarela, strogonoff de carne e batata palha.",
            "price": 3800,
            "fullPrice": 7600
          },
          {
            "id": "9807490",
            "name": "1/2 Strogonoff de Frango",
            "description": "Mussarela, strogonoff de frango e orégano.",
            "price": 3700,
            "fullPrice": 7400
          },
          {
            "id": "ajuste-fratelo-g2s",
            "name": "1/2 Fratelo (Da Casa)",
            "description": "Mussarela, mignon em cubos acebolado, cheddar e molho barbecue.",
            "price": 4300,
            "adjustment": "Fratelo (Da Casa) existia na Pizza Grande de 1 sabor (R$ 86,00) e na Média 2 Sabores, mas não na Grande 2 Sabores. Preço derivado pela mesma regra de todas as outras metades deste grupo (preço da Grande de 1 sabor ÷ 2): R$ 43,00. Descrição copiada da opção de origem.",
            "fullPrice": 8600
          },
          {
            "id": "9807492",
            "name": "1/2 Pizza Fiorella",
            "description": "Mussarela, frango, bacon, catupiry e batata palha.",
            "price": 3600,
            "fullPrice": 7200
          },
          {
            "id": "9807493",
            "name": "1/2 Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, bacon, calabresa, catupiry e batata palha.",
            "price": 3800,
            "fullPrice": 7600
          },
          {
            "id": "9807494",
            "name": "1/2 Nova Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, tomate, frango, calabresa, bacon e cheddar.",
            "price": 3800,
            "fullPrice": 7600
          },
          {
            "id": "9807495",
            "name": "1/2 Brigadeiro",
            "description": "Mussarela, chocolate, granulado e leite condensado.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807496",
            "name": "1/2 Prestígio",
            "description": "Mussarela, chocolate, coco e leite condensado.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807497",
            "name": "1/2 Banana",
            "description": "Mussarela, banana, canela e leite condensado.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9807498",
            "name": "1/2 Crocante",
            "description": "Mussarela, amendoim, chocolate e leite condensado.",
            "price": 3300,
            "fullPrice": 6600
          },
          {
            "id": "9863869",
            "name": "1/2 Banana Nevada",
            "description": "Mussarela, banana, chocolate branco",
            "price": 3300,
            "adjustment": "Padronização da fração (Grande 2 Sabores). Receita e preço inalterados.",
            "fullPrice": 6600
          }
        ]
      }
    ]
  },
  {
    "id": "5387554",
    "slug": "pizza-grande-3-sabores",
    "categoryId": "943537",
    "name": "Pizza Grande - 3 Sabores",
    "description": "Escolha sua Pizza!",
    "tag": "35 cm",
    "basePrice": 0,
    "image": "products/pizza-grande-3-sabores",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366639069b80056e2611.jpeg",
    "groups": [
      {
        "id": "1198938",
        "name": "Escolha sua Pizza!",
        "code": "G3S",
        "min": 3,
        "max": 3,
        "pricing": "highest",
        "uniqueChoice": true,
        "options": [
          {
            "id": "9807499",
            "name": "1/3 Peruana",
            "description": "Mussarela, atum, ervilha, cebola e azeitona.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807500",
            "name": "1/3 Atum",
            "description": "Mussarela, atum, cebola, azeitona e orégano.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807501",
            "name": "1/3 Estilo do Chefe",
            "description": "Mussarela, molho de pimenta, lombo, cheddar e pimentão.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807502",
            "name": "1/3 Siciliana",
            "description": "Mussarela, champignon, bacon, cheddar e orégano.",
            "price": 2400
          },
          {
            "id": "9807503",
            "name": "1/3 Moda Caipira",
            "description": "Mussarela, milho, frango, tomate e orégano.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807504",
            "name": "1/3 Alho e Óleo",
            "description": "Mussarela, alho, óleo, orégano e azeitona.",
            "price": 1933,
            "fullPrice": 5800
          },
          {
            "id": "9807505",
            "name": "1/3 Lombo com Cheddar",
            "description": "Mussarela, lombo, cheddar e orégano.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807506",
            "name": "1/3 À Moda",
            "description": "Mussarela, presunto, ovos, calabresa e palmito.",
            "price": 2133,
            "fullPrice": 6400
          },
          {
            "id": "9807507",
            "name": "1/3 Inglesa",
            "description": "Mussarela, calabresa, palmito, cebola, milho e ervilha.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807508",
            "name": "1/3 Paulista",
            "description": "Mussarela, milho, palmito, ervilha, tomate e champignon.",
            "price": 2133,
            "fullPrice": 6400
          },
          {
            "id": "9807509",
            "name": "1/3 Vegetariana",
            "description": "Mussarela, palmito, milho, ervilha, tomate e orégano.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807510",
            "name": "1/3 Tivoli",
            "description": "Mussarela, presunto, milho, tomate, cebola, ovos e manjericão.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807511",
            "name": "1/3 Americana",
            "description": "Mussarela, rodelas de tomate, calabresa, bacon e cebola.",
            "price": 2267,
            "fullPrice": 6800
          },
          {
            "id": "9807512",
            "name": "1/3 Romana",
            "description": "Mussarela, tomate, parmesão e orégano.",
            "price": 1933,
            "fullPrice": 5800
          },
          {
            "id": "9807513",
            "name": "1/3 Magnífica",
            "description": "Mussarela, tomate, bacon, ovos, parmesão e catupiry.",
            "price": 2267,
            "fullPrice": 6800
          },
          {
            "id": "9807514",
            "name": "1/3 Queijo",
            "description": "Mussarela, molho de tomate, orégano e azeitona.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807515",
            "name": "1/3 Queijo Crocante",
            "description": "Mussarela, molho de tomate, batata palha e orégano.",
            "price": 2133,
            "fullPrice": 6400
          },
          {
            "id": "9807516",
            "name": "1/3 3 Queijos",
            "description": "Mussarela, catupiry, provolone, orégano e azeitona.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807517",
            "name": "1/3 4 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão e orégano.",
            "price": 2267,
            "fullPrice": 6800
          },
          {
            "id": "9807518",
            "name": "1/3 6 Queijos",
            "description": "Mussarela, catupiry, provolone, parmesão, cheddar e gorgonzola.",
            "price": 2400,
            "fullPrice": 7200
          },
          {
            "id": "9807519",
            "name": "1/3 Baiana",
            "description": "Mussarela, calabresa, ovos, cebola, pimenta calabresa e orégano.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807520",
            "name": "1/3 Calabresa",
            "description": "Mussarela, calabresa fatiada, cebola e orégano.",
            "price": 1933,
            "fullPrice": 5800
          },
          {
            "id": "9807521",
            "name": "1/3 Calabresa com Cheddar",
            "description": "Mussarela, calabresa fatiada e cheddar.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807522",
            "name": "1/3 Calabresa com Catupiry",
            "description": "Mussarela, calabresa fatiada e catupiry.",
            "price": 2267
          },
          {
            "id": "9807523",
            "name": "1/3 Presunto",
            "description": "Mussarela, presunto, ervilha e orégano.",
            "price": 1933,
            "fullPrice": 5800
          },
          {
            "id": "9807524",
            "name": "1/3 Marguerita",
            "description": "Mussarela, presunto, tomate, parmesão e manjericão.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807525",
            "name": "1/3 Eldorado",
            "description": "Mussarela, presunto, bacon, milho e orégano.",
            "price": 2267,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807526",
            "name": "1/3 Portuguesa",
            "description": "Mussarela, presunto, ovos, cebola e azeitona.",
            "price": 2067,
            "fullPrice": 6200
          },
          {
            "id": "9807527",
            "name": "1/3 Portuguesa Especial",
            "description": "Mussarela, presunto, ovos, ervilha, palmito e catupiry.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807528",
            "name": "1/3 Tropical",
            "description": "Mussarela, presunto, calabresa, palmito e orégano.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807529",
            "name": "1/3 Frango",
            "description": "Mussarela, frango e orégano.",
            "price": 1933,
            "fullPrice": 5800
          },
          {
            "id": "9807530",
            "name": "1/3 Frango com Cheddar",
            "description": "Mussarela, frango, cheddar e orégano.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807531",
            "name": "1/3 Frango com Catupiry",
            "description": "Mussarela, frango, catupiry e orégano.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807532",
            "name": "1/3 Frango Cremoso",
            "description": "Mussarela, frango, requeijão e orégano.",
            "price": 2400,
            "fullPrice": 7200
          },
          {
            "id": "9807533",
            "name": "1/3 Frango com Bacon",
            "description": "Mussarela, frango, bacon, orégano e azeitona.",
            "price": 2267,
            "fullPrice": 6800
          },
          {
            "id": "9807534",
            "name": "1/3 Preferida",
            "description": "Mussarela, bacon, tomate, catupiry e parmesão.",
            "price": 2400,
            "fullPrice": 7200
          },
          {
            "id": "9807535",
            "name": "1/3 Bacon",
            "description": "Mussarela, bacon, orégano e azeitona.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807536",
            "name": "1/3 Xizi",
            "description": "Mussarela, bacon, catupiry e batata palha.",
            "price": 2400,
            "fullPrice": 7200
          },
          {
            "id": "9807537",
            "name": "1/3 Bacon com Ovos",
            "description": "Mussarela, bacon, ovos e orégano.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807538",
            "name": "1/3 Pizzaiolo",
            "description": "Mussarela, bacon, calabresa e catupiry.",
            "price": 2267,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807539",
            "name": "1/3 Francesa",
            "description": "Mussarela, palmito, ervilha, ovos, cebola e orégano.",
            "price": 1933,
            "fullPrice": 5800
          },
          {
            "id": "9807540",
            "name": "1/3 Cracóvia",
            "description": "Mussarela, cracóvia, ovos, bacon, palmito e cheddar.",
            "price": 2267,
            "fullPrice": 6800
          },
          {
            "id": "9807541",
            "name": "1/3 Strogonoff de Carne",
            "description": "Mussarela, strogonoff de carne e batata palha.",
            "price": 2533,
            "fullPrice": 7600
          },
          {
            "id": "9807542",
            "name": "1/3 Strogonoff de Frango",
            "description": "Mussarela, strogonoff de frango e orégano.",
            "price": 2467,
            "fullPrice": 7400
          },
          {
            "id": "ajuste-fratelo-g3s",
            "name": "1/3 Fratelo (Da Casa)",
            "description": "Mussarela, mignon em cubos acebolado, cheddar e molho barbecue.",
            "price": 2867,
            "adjustment": "Fratelo (Da Casa) não existia na Grande 3 Sabores. Preço derivado pela mesma regra dos outros terços (preço da Grande de 1 sabor ÷ 3, arredondado ao centavo): R$ 28,67. A pizza completa com Fratelo custa R$ 86,00 (ver regra de pizza completa).",
            "fullPrice": 8600
          },
          {
            "id": "9807544",
            "name": "1/3 Pizza Fiorella",
            "description": "Mussarela, frango, bacon, catupiry e batata palha.",
            "price": 2400,
            "fullPrice": 7200
          },
          {
            "id": "9807545",
            "name": "1/3 Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, bacon, calabresa, catupiry e batata palha.",
            "price": 2533,
            "fullPrice": 7600
          },
          {
            "id": "9807546",
            "name": "1/3 Nova Lamontanha",
            "description": "Mussarela, presunto, milho, ervilha, tomate, frango, calabresa, bacon e cheddar.",
            "price": 2533,
            "fullPrice": 7600
          },
          {
            "id": "9807547",
            "name": "1/3 Brigadeiro",
            "description": "Mussarela, chocolate, granulado e leite condensado.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807548",
            "name": "1/3 Prestígio",
            "description": "Mussarela, chocolate, coco e leite condensado.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807549",
            "name": "1/3 Banana",
            "description": "Mussarela, banana, canela e leite condensado.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9807550",
            "name": "1/3 Crocante",
            "description": "Mussarela, amendoim, chocolate e leite condensado.",
            "price": 2200,
            "fullPrice": 6600
          },
          {
            "id": "9863873",
            "name": "1/3 Banana Nevada",
            "description": "Mussarela, banana, chocolate branco",
            "price": 2200,
            "adjustment": "Padronização da fração (Grande 3 Sabores). Receita e preço inalterados.",
            "fullPrice": 6600
          }
        ]
      }
    ]
  },
  {
    "id": "5395382",
    "slug": "pizza-media-doce-1-sabor",
    "categoryId": "943513",
    "name": "Pizza Média Doce - 1 Sabor",
    "description": "Escolha sua Pizza!",
    "tag": "30 cm",
    "basePrice": 0,
    "image": "products/pizza-media-doce",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/5Mhu9Eb5DPbqV9hTNN5s3THlZv7Ftnsg898lzwH1.png",
    "groups": [
      {
        "id": "1200205",
        "name": "Escolha sua Pizza!",
        "code": "M1S Doce",
        "min": 1,
        "max": 1,
        "pricing": "highest",
        "uniqueChoice": false,
        "options": [
          {
            "id": "9816241",
            "name": "Brigadeiro",
            "description": "Mussarela, chocolate, granulado e leite condensado.",
            "price": 4600
          },
          {
            "id": "9816242",
            "name": "Prestígio",
            "description": "Mussarela, chocolate, coco e leite condensado.",
            "price": 4600
          },
          {
            "id": "9816243",
            "name": "Banana",
            "description": "Mussarela, banana, canela e leite condensado.",
            "price": 4600
          },
          {
            "id": "9816244",
            "name": "Crocante",
            "description": "Mussarela, amendoim, chocolate e leite condensado.",
            "price": 4600
          },
          {
            "id": "9816245",
            "name": "Banana Nevada",
            "description": "Mussarela, banana, chocolate branco e leite condensado.",
            "price": 4600
          }
        ]
      }
    ]
  },
  {
    "id": "5395384",
    "slug": "pizza-grande-doce-1-sabor",
    "categoryId": "943513",
    "name": "Pizza Grande Doce - 1 Sabor",
    "description": "Escolha sua Pizza!",
    "tag": "35 cm",
    "basePrice": 0,
    "image": "products/pizza-grande-doce",
    "kind": "pizza",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177375982769b96d5339bc2.jpeg",
    "groups": [
      {
        "id": "1200206",
        "name": "Escolha sua Pizza!",
        "code": "G1S Doce",
        "min": 1,
        "max": 1,
        "pricing": "sum",
        "uniqueChoice": false,
        "options": [
          {
            "id": "9816246",
            "name": "Brigadeiro",
            "description": "Mussarela, chocolate, granulado e leite condensado.",
            "price": 6600
          },
          {
            "id": "9816247",
            "name": "Prestígio",
            "description": "Mussarela, chocolate, coco e leite condensado.",
            "price": 6600
          },
          {
            "id": "9816248",
            "name": "Banana",
            "description": "Mussarela, banana, canela e leite condensado.",
            "price": 6600
          },
          {
            "id": "9816249",
            "name": "Crocante",
            "description": "Mussarela, amendoim, chocolate e leite condensado.",
            "price": 6600
          },
          {
            "id": "9816250",
            "name": "Banana Nevada",
            "description": "Mussarela, banana, chocolate branco e leite condensado.",
            "price": 6600
          }
        ]
      }
    ]
  },
  {
    "id": "5387560",
    "slug": "esfihas-salgadas",
    "categoryId": "941986",
    "name": "Esfihas Salgadas",
    "description": "Escolha suas Esfihas!",
    "basePrice": 0,
    "image": "products/esfihas-salgadas",
    "kind": "esfiha",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366641169b8006b8f225.jpeg",
    "groups": [
      {
        "id": "1198941",
        "name": "Escolha suas Esfihas!",
        "code": "Salgadas",
        "min": 1,
        "max": 50,
        "pricing": "sum",
        "uniqueChoice": false,
        "options": [
          {
            "id": "9807635",
            "name": "Carne",
            "description": "",
            "price": 550
          },
          {
            "id": "9807572",
            "name": "Frango e Catupiry",
            "description": "",
            "price": 550
          },
          {
            "id": "9807573",
            "name": "Frango e Cheddar",
            "description": "",
            "price": 550
          },
          {
            "id": "9807574",
            "name": "Calabresa e Catupiry",
            "description": "",
            "price": 550
          },
          {
            "id": "9807575",
            "name": "Calabresa e Cheddar",
            "description": "",
            "price": 550
          },
          {
            "id": "9807576",
            "name": "Bacon e Catupiry",
            "description": "",
            "price": 550
          },
          {
            "id": "9807577",
            "name": "Bacon e Cheddar",
            "description": "",
            "price": 550
          },
          {
            "id": "9807578",
            "name": "Palmito e Catupiry",
            "description": "",
            "price": 550
          },
          {
            "id": "9807579",
            "name": "Palmito e Cheddar",
            "description": "",
            "price": 550
          },
          {
            "id": "9807580",
            "name": "Tomate e Catupiry",
            "description": "",
            "price": 550
          },
          {
            "id": "9807581",
            "name": "Tomate e Cheddar",
            "description": "",
            "price": 550
          },
          {
            "id": "9807582",
            "name": "Milho e Catupiry",
            "description": "",
            "price": 550
          },
          {
            "id": "9807583",
            "name": "Milho e Cheddar",
            "description": "",
            "price": 550
          },
          {
            "id": "9807584",
            "name": "Mussarela",
            "description": "",
            "price": 550
          },
          {
            "id": "9807585",
            "name": "Frango, Mussarela e Catupiry",
            "description": "",
            "price": 600
          },
          {
            "id": "9807586",
            "name": "Frango, Mussarela e Cheddar",
            "description": "",
            "price": 600
          },
          {
            "id": "9807587",
            "name": "Calabresa, Mussarela e Catupiry",
            "description": "",
            "price": 600
          },
          {
            "id": "9807588",
            "name": "Calabresa, Mussarela e Cheddar",
            "description": "",
            "price": 600
          },
          {
            "id": "9807589",
            "name": "Bacon, Mussarela e Catupiry",
            "description": "",
            "price": 600
          },
          {
            "id": "9807590",
            "name": "Bacon, Mussarela e Cheddar",
            "description": "",
            "price": 600
          },
          {
            "id": "9807591",
            "name": "Palmito, Mussarela e Catupiry",
            "description": "",
            "price": 600
          },
          {
            "id": "9807592",
            "name": "Palmito, Mussarela e Cheddar",
            "description": "",
            "price": 600
          },
          {
            "id": "9807593",
            "name": "Tomate, Mussarela e Catupiry",
            "description": "",
            "price": 600
          },
          {
            "id": "9807594",
            "name": "Tomate, Mussarela e Cheddar",
            "description": "",
            "price": 600
          },
          {
            "id": "9807595",
            "name": "Milho, Mussarela e Catupiry",
            "description": "",
            "price": 600
          },
          {
            "id": "9807596",
            "name": "Milho, Mussarela e Cheddar",
            "description": "",
            "price": 600
          },
          {
            "id": "9807597",
            "name": "Frango, Mussarela, Milho e Catupiry",
            "description": "",
            "price": 650
          },
          {
            "id": "9807598",
            "name": "Frango, Mussarela, Bacon e Catupiry",
            "description": "",
            "price": 650
          },
          {
            "id": "9807599",
            "name": "Frango, Mussarela, Bacon e Cheddar",
            "description": "",
            "price": 650
          },
          {
            "id": "9807600",
            "name": "Calabresa, Mussarela, Milho e Catupiry",
            "description": "",
            "price": 650
          },
          {
            "id": "9807601",
            "name": "Calabresa, Mussarela, Milho e Cheddar",
            "description": "",
            "price": 650
          },
          {
            "id": "9807602",
            "name": "Bacon, Mussarela, Milho e Catupiry",
            "description": "",
            "price": 650
          },
          {
            "id": "9807603",
            "name": "Bacon, Mussarela, Milho e Cheddar",
            "description": "",
            "price": 650
          },
          {
            "id": "9807604",
            "name": "Palmito, Mussarela, Milho e Catupiry",
            "description": "",
            "price": 650
          },
          {
            "id": "9807605",
            "name": "Palmito, Mussarela, Milho e Cheddar",
            "description": "",
            "price": 650
          },
          {
            "id": "9807606",
            "name": "Tomate, Mussarela, Milho e Catupiry",
            "description": "",
            "price": 650
          },
          {
            "id": "9807607",
            "name": "Tomate, Mussarela, Milho e Cheddar",
            "description": "",
            "price": 650
          },
          {
            "id": "9807608",
            "name": "Lamontanha",
            "description": "Presunto, mussarela, milho, ervilha, bacon, calabresa, catupiry e batata palha.",
            "price": 700
          },
          {
            "id": "9807609",
            "name": "Xizi",
            "description": "Mussarela, bacon, catupiry e batata palha.",
            "price": 700
          },
          {
            "id": "9807610",
            "name": "Eldorado",
            "description": "Presunto, mussarela, milho e bacon.",
            "price": 700
          },
          {
            "id": "9807611",
            "name": "Moda Caipira",
            "description": "Mussarela, frango, tomate e milho.",
            "price": 700
          },
          {
            "id": "9807612",
            "name": "Pizzaiolo",
            "description": "Mussarela, bacon, calabresa e catupiry.",
            "price": 700
          },
          {
            "id": "9807613",
            "name": "Preferida",
            "description": "Mussarela, tomate, bacon e catupiry.",
            "price": 700
          },
          {
            "id": "9807614",
            "name": "Quatro Queijos",
            "description": "Mussarela, provolone, parmesão e catupiry.",
            "price": 700
          },
          {
            "id": "9807615",
            "name": "Strogonoff de Carne",
            "description": "Mussarela, estrogonofe e batata palha.",
            "price": 700,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9807616",
            "name": "Strogonoff de Frango",
            "description": "Mussarela, estrogonofe e batata palha.",
            "price": 700,
            "adjustment": "Padronização de nomes aprovada pelo proprietário em 12/12/2026. Receita e preço inalterados."
          },
          {
            "id": "9919918",
            "name": "Calabresa e mussarela",
            "description": "",
            "price": 600
          },
          {
            "id": "9919919",
            "name": "Bacon e mussarela",
            "description": "",
            "price": 600
          },
          {
            "id": "9919920",
            "name": "Palmito e mussarela",
            "description": "",
            "price": 600
          },
          {
            "id": "9919921",
            "name": "Tomate e mussarela",
            "description": "",
            "price": 600
          },
          {
            "id": "9919922",
            "name": "Milho e mussarela",
            "description": "",
            "price": 600
          },
          {
            "id": "9919923",
            "name": "Presunto e mussarela",
            "description": "",
            "price": 600
          },
          {
            "id": "9919917",
            "name": "Frango e mussarela",
            "description": "",
            "price": 600
          }
        ]
      }
    ]
  },
  {
    "id": "5387583",
    "slug": "esfihas-doces",
    "categoryId": "941986",
    "name": "Esfihas Doces",
    "description": "Escolha suas Esfihas!",
    "basePrice": 0,
    "image": "products/esfihas-doces",
    "kind": "esfiha",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366641569b8006faca68.jpeg",
    "groups": [
      {
        "id": "1198943",
        "name": "Escolha suas Esfihas!",
        "code": "Doces",
        "min": 1,
        "max": 50,
        "pricing": "sum",
        "uniqueChoice": false,
        "options": [
          {
            "id": "9807621",
            "name": "Chocolate preto",
            "description": "",
            "price": 550
          },
          {
            "id": "9807622",
            "name": "Chocolate branco",
            "description": "",
            "price": 550
          },
          {
            "id": "9807623",
            "name": "Chocolate preto com banana",
            "description": "",
            "price": 550
          },
          {
            "id": "9807624",
            "name": "Banana com canela",
            "description": "",
            "price": 550
          },
          {
            "id": "9807625",
            "name": "Chocolate com coco",
            "description": "",
            "price": 550
          },
          {
            "id": "9807626",
            "name": "Chocolate preto com granulado",
            "description": "",
            "price": 550
          },
          {
            "id": "9807627",
            "name": "Chocolate preto com confete",
            "description": "",
            "price": 550
          },
          {
            "id": "9807628",
            "name": "Chocolate preto com amendoim",
            "description": "",
            "price": 550
          },
          {
            "id": "9807629",
            "name": "Chocolate preto e branco",
            "description": "",
            "price": 550
          },
          {
            "id": "9807630",
            "name": "Chocolate preto com morango",
            "description": "",
            "price": 700
          },
          {
            "id": "9807631",
            "name": "Chocolate branco com morango",
            "description": "",
            "price": 700
          },
          {
            "id": "9863917",
            "name": "Banana Nevada",
            "description": "Mussarela banana, chocolate branco",
            "price": 600,
            "adjustment": "Mesma grafia usada nas pizzas doces de 1 sabor. Receita e preço inalterados."
          }
        ]
      }
    ]
  },
  {
    "id": "5387592",
    "slug": "coca-cola-zero-lata",
    "categoryId": "941994",
    "name": "Coca Cola Zero Lata",
    "description": "Lata 350 mL",
    "basePrice": 600,
    "image": "drinks/5387592",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/GXhyJoS8LORrocwWAQczxMbNqTWecUK89VJUlxcs.jpg",
    "groups": []
  },
  {
    "id": "5387594",
    "slug": "guarana-antarctica-lata",
    "categoryId": "941994",
    "name": "Guaraná Antárctica Lata",
    "description": "Lata 350 mL",
    "basePrice": 600,
    "image": "drinks/5387594",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/2KokLuyS77Kztr1RwQ3o2YEn1fyQNVPAOlbCRS4e.jpg",
    "groups": []
  },
  {
    "id": "5387595",
    "slug": "coca-cola-600-ml",
    "categoryId": "941994",
    "name": "Coca Cola 600 mL",
    "description": "Garrafa 600 mL",
    "basePrice": 800,
    "image": "drinks/5387595",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366644169b800892a639.jpeg",
    "groups": []
  },
  {
    "id": "5387596",
    "slug": "coca-cola-zero-600-ml",
    "categoryId": "941994",
    "name": "Coca Cola Zero 600 mL",
    "description": "Garrafa 600 mL",
    "basePrice": 800,
    "image": "drinks/5387596",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366644669b8008ed7965.jpeg",
    "groups": []
  },
  {
    "id": "5387600",
    "slug": "guarana-antarctica-600-ml",
    "categoryId": "941994",
    "name": "Guaraná Antárctica 600 mL",
    "description": "Garrafa 600 mL",
    "basePrice": 800,
    "image": "drinks/5387600",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366645169b800939c80e.jpeg",
    "groups": []
  },
  {
    "id": "5387590",
    "slug": "coca-cola-lata",
    "categoryId": "941994",
    "name": "Coca Cola Lata",
    "description": "Lata 350 mL",
    "basePrice": 600,
    "image": "drinks/5387590",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366643369b80081e15d1.jpeg",
    "groups": []
  },
  {
    "id": "5387603",
    "slug": "coca-cola-1l",
    "categoryId": "941994",
    "name": "Coca Cola 1L",
    "description": "Garrafa 1L",
    "basePrice": 1000,
    "image": "drinks/5387603",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366645669b80098200c4.jpeg",
    "groups": []
  },
  {
    "id": "5387606",
    "slug": "coca-cola-2l",
    "categoryId": "941994",
    "name": "Coca Cola 2L",
    "description": "Garrafa 2L",
    "basePrice": 1500,
    "image": "drinks/5387606",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366646169b8009de6b73.jpeg",
    "groups": []
  },
  {
    "id": "5387607",
    "slug": "coca-cola-zero-2l",
    "categoryId": "941994",
    "name": "Coca Cola Zero 2L",
    "description": "Garrafa 2L",
    "basePrice": 1500,
    "image": "drinks/5387607",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/IODLLY8CdufWlfwDm25PmaU6Ukhxt2u9pDDrysVk.jpg",
    "groups": []
  },
  {
    "id": "5387609",
    "slug": "guarana-antarctica-2l",
    "categoryId": "941994",
    "name": "Guaraná Antárctica 2L",
    "description": "Garrafa 2L",
    "basePrice": 1400,
    "image": "drinks/5387609",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/177366647069b800a6451ab.jpeg",
    "groups": []
  },
  {
    "id": "5387610",
    "slug": "agua-s-gas",
    "categoryId": "941994",
    "name": "Água s/ Gás",
    "description": "Garrafa 500 mL",
    "basePrice": 500,
    "image": "drinks/5387610",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/8Wci4AFKKH7GBNsWtBJvPoU2gCNx6zU3NOUA5kCx.jpg",
    "groups": []
  },
  {
    "id": "5387611",
    "slug": "agua-c-gas",
    "categoryId": "941994",
    "name": "Água c/ Gás",
    "description": "Garrafa 500 mL",
    "basePrice": 550,
    "image": "drinks/5387611",
    "kind": "drink",
    "promotion": false,
    "bestSeller": false,
    "sourceImage": "https://instadelivery-public.nyc3.digitaloceanspaces.com/images/mWQIoQgS2UOakqbvPqAIA0dpgO2hk5WvUalgiIjH.jpg",
    "groups": []
  }
];
