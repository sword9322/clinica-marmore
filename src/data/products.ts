import type { ProductCategory } from "./navigation";

export interface Product {
  slug: string;
  name: string;
  category: Exclude<ProductCategory, "Todos">;
  description: string;
  excerpt: string;
  price: number;
  priceMax?: number;
  image: string;
  inStock: boolean;
  stockCount?: number;
  specifications: { label: string; value: string }[];
  downloads?: { label: string; url: string }[];
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: "bert-27",
    name: "BERT 27",
    category: "Limpeza",
    description:
      "Detergente alcalino de alta performance para limpeza profunda de pedras porosas e não porosas. Formulado para remoção de sujidade incrustada sem danificar o substrato.",
    excerpt: "Detergente alcalino para limpeza profunda de pedra.",
    price: 24.9,
    priceMax: 89.9,
    image: "/images/projects/kitchen-marble.png",
    inStock: true,
    stockCount: 67,
    specifications: [
      { label: "Tipo", value: "Detergente alcalino" },
      { label: "Diluição", value: "1:5 a 1:10" },
      { label: "Aplicação", value: "Pavimentos e revestimentos" },
      { label: "Marca", value: "Bellinzoni" },
    ],
    featured: true,
  },
  {
    slug: "block-d70",
    name: "Block D-70",
    category: "Impermeabilização",
    description:
      "Impermeabilizante oleo-repelente de alta penetração para mármore, granito e pedras calcárias. Proteção duradoura contra água, óleos e manchas orgânicas.",
    excerpt: "Impermeabilizante oleo-repelente de alta penetração.",
    price: 45.0,
    priceMax: 180.0,
    image: "/images/projects/luxury-bathroom.jpg",
    inStock: true,
    stockCount: 34,
    specifications: [
      { label: "Tipo", value: "Impermeabilizante oleo-repelente" },
      { label: "Rendimento", value: "8-12 m²/L" },
      { label: "Secagem", value: "4-6 horas" },
      { label: "Marca", value: "Bellinzoni" },
    ],
    featured: true,
  },
  {
    slug: "duralbrill",
    name: "Duralbrill",
    category: "Polimento",
    description:
      "Cristalizador ácido para vitrificação de mármore e calcário. Cria camada protetora com brilho espelhado e resistência ao desgaste.",
    excerpt: "Cristalizador para brilho espelhado em mármore.",
    price: 38.5,
    priceMax: 145.0,
    image: "/images/projects/standard-bank.jpg",
    inStock: true,
    specifications: [
      { label: "Tipo", value: "Cristalizador ácido" },
      { label: "Acabamento", value: "Brilho espelhado" },
      { label: "Aplicação", value: "Mármore e calcário" },
      { label: "Marca", value: "Bellinzoni" },
    ],
    featured: true,
  },
  {
    slug: "lem-3",
    name: "LEM 3",
    category: "Manutenção",
    description:
      "Detergente neutro para manutenção periódica de pedras tratadas. Preserva tratamentos existentes enquanto remove sujidade do dia-a-dia.",
    excerpt: "Detergente neutro para manutenção periódica.",
    price: 18.9,
    priceMax: 65.0,
    image: "/images/projects/interior-luxury.png",
    inStock: true,
    stockCount: 120,
    specifications: [
      { label: "Tipo", value: "Detergente neutro" },
      { label: "pH", value: "Neutro (7)" },
      { label: "Frequência", value: "Semanal / Quinzenal" },
      { label: "Marca", value: "Bellinzoni" },
    ],
  },
  {
    slug: "decar-dos",
    name: "Decer-Dos",
    category: "Limpeza",
    description:
      "Removedor de ceras e tratamentos antigos. Prepara a superfície para novos tratamentos com máxima aderência e performance.",
    excerpt: "Removedor de ceras e tratamentos antigos.",
    price: 32.0,
    priceMax: 98.0,
    image: "/images/projects/kitchen-marble.png",
    inStock: true,
    specifications: [
      { label: "Tipo", value: "Decerador" },
      { label: "Uso", value: "Preparação de superfície" },
      { label: "Marca", value: "Bellinzoni" },
    ],
  },
  {
    slug: "duralmax",
    name: "DuralMax",
    category: "Proteção",
    description:
      "Protetor multi-superfície para pedra natural com resistência química superior. Ideal para cozinhas, casas de banho e áreas comerciais.",
    excerpt: "Protetor multi-superfície de alta resistência.",
    price: 52.0,
    priceMax: 195.0,
    image: "/images/projects/luxury-bathroom.jpg",
    inStock: true,
    specifications: [
      { label: "Tipo", value: "Protetor impregnante" },
      { label: "Proteção", value: "Água, óleo, ácidos" },
      { label: "Marca", value: "Bellinzoni" },
    ],
  },
  {
    slug: "as-11",
    name: "AS 11",
    category: "Recuperação",
    description:
      "Pasta diamantada para recuperação e polimento mecânico de superfícies desgastadas. Restaura brilho original em pedras naturais.",
    excerpt: "Pasta diamantada para recuperação mecânica.",
    price: 28.0,
    priceMax: 110.0,
    image: "/images/projects/standard-bank.jpg",
    inStock: true,
    specifications: [
      { label: "Tipo", value: "Pasta diamantada" },
      { label: "Granulação", value: "Variável" },
      { label: "Marca", value: "Bellinzoni" },
    ],
  },
  {
    slug: "anti-graffiti-strip",
    name: "Anti Graffiti Strip",
    category: "Recuperação",
    description:
      "Removedor especializado de graffiti e tintas em superfícies de pedra natural sem danificar o acabamento original.",
    excerpt: "Removedor de graffiti para pedra natural.",
    price: 35.0,
    priceMax: 125.0,
    image: "/images/projects/interior-luxury.png",
    inStock: false,
    specifications: [
      { label: "Tipo", value: "Removedor de graffiti" },
      { label: "Marca", value: "Bellinzoni" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(currentSlug: string, limit = 4): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
