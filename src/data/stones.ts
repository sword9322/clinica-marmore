export interface Stone {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  characteristics: { label: string; value: string }[];
  advantages: string[];
  applications: string[];
  maintenance: string;
  gallery: string[];
  recommendedProducts: string[];
}

export const stones: Stone[] = [
  {
    slug: "marmore",
    name: "Mármore",
    subtitle: "Elegância atemporal",
    description:
      "O mármore é sinónimo de luxo e sofisticação. Formado por calcário metamórfico, apresenta veios únicos que tornam cada peça irrepetível. Ideal para interiores de alto padrão.",
    image: "/images/projects/kitchen-marble.png",
    characteristics: [
      { label: "Composição", value: "Calcário metamórfico" },
      { label: "Dureza", value: "3–4 Mohs" },
      { label: "Porosidade", value: "Baixa a média" },
      { label: "Acabamentos", value: "Polido, honed, escovado" },
    ],
    advantages: [
      "Estética única e atemporal",
      "Valorização do imóvel",
      "Versatilidade de aplicações",
      "Brilho natural excecional",
    ],
    applications: ["Bancadas", "Pavimentos", "Revestimentos", "Lavatórios", "Lareiras"],
    maintenance: "Impermeabilização obrigatória. Limpeza com detergente neutro. Evitar ácidos.",
    gallery: ["/images/projects/kitchen-marble.png", "/images/projects/luxury-bathroom.jpg"],
    recommendedProducts: ["bert-27", "block-d70", "duralbrill", "lem-3"],
  },
  {
    slug: "granito",
    name: "Granito",
    subtitle: "Resistência e durabilidade",
    description:
      "O granito é uma rocha ígnea de extrema dureza e resistência. Perfeito para áreas de alto tráfego e uso intensivo, mantendo a beleza ao longo de décadas.",
    image: "/images/projects/standard-bank.jpg",
    characteristics: [
      { label: "Composição", value: "Rocha ígnea" },
      { label: "Dureza", value: "6–7 Mohs" },
      { label: "Porosidade", value: "Baixa" },
      { label: "Acabamentos", value: "Polido, flamejado, escovado" },
    ],
    advantages: [
      "Extrema resistência ao desgaste",
      "Baixa porosidade",
      "Resistente a riscos",
      "Ideal para exteriores",
    ],
    applications: ["Pavimentos comerciais", "Fachadas", "Bancadas", "Escadas"],
    maintenance: "Impermeabilização recomendada. Limpeza periódica com produtos neutros.",
    gallery: ["/images/projects/standard-bank.jpg"],
    recommendedProducts: ["block-d70", "lem-3", "duralmax"],
  },
  {
    slug: "travertino",
    name: "Travertino",
    subtitle: "Calor mediterrânico",
    description:
      "O travertino é uma pedra calcária com cavidades naturais que conferem textura única. Muito apreciado em arquitetura mediterrânica e interiores contemporâneos.",
    image: "/images/projects/luxury-bathroom.jpg",
    characteristics: [
      { label: "Composição", value: "Calcário sedimentar" },
      { label: "Dureza", value: "3–4 Mohs" },
      { label: "Porosidade", value: "Média a alta" },
      { label: "Acabamentos", value: "Polido, honed, preenchido" },
    ],
    advantages: [
      "Estética mediterrânica autêntica",
      "Tonalidades quentes naturais",
      "Versátil interior/exterior",
      "Envelhecimento elegante",
    ],
    applications: ["Pavimentos", "Paredes", "Lavatórios", "Piscinas", "Fachadas"],
    maintenance: "Preenchimento de cavidades e impermeabilização essenciais.",
    gallery: ["/images/projects/luxury-bathroom.jpg"],
    recommendedProducts: ["bert-27", "block-d70", "duralbrill"],
  },
  {
    slug: "calcario",
    name: "Calcário",
    subtitle: "Sofisticação natural",
    description:
      "O calcário oferece tonalidades suaves e uniformes, ideal para ambientes minimalistas e contemporâneos. Requer tratamento especializado para máxima durabilidade.",
    image: "/images/projects/interior-luxury.png",
    characteristics: [
      { label: "Composição", value: "Carbonato de cálcio" },
      { label: "Dureza", value: "3 Mohs" },
      { label: "Porosidade", value: "Média" },
      { label: "Acabamentos", value: "Honed, escovado, polido" },
    ],
    advantages: [
      "Tonalidades uniformes e suaves",
      "Acabamento honed elegante",
      "Excelente isolamento térmico",
      "Sustentável e natural",
    ],
    applications: ["Pavimentos", "Revestimentos", "Lareiras", "Elementos decorativos"],
    maintenance: "Evitar contacto com ácidos. Impermeabilização e manutenção regular.",
    gallery: ["/images/projects/interior-luxury.png"],
    recommendedProducts: ["bert-27", "block-d70", "lem-3"],
  },
  {
    slug: "ardosia",
    name: "Ardósia & Xisto",
    subtitle: "Textura e carácter",
    description:
      "Ardósias e xistos conferem textura rústica e carácter único a interiores e exteriores. Ideais para ambientes que valorizam a autenticidade da pedra natural.",
    image: "/images/projects/standard-bank.jpg",
    characteristics: [
      { label: "Composição", value: "Rocha metamórfica" },
      { label: "Dureza", value: "5–6 Mohs" },
      { label: "Porosidade", value: "Baixa" },
      { label: "Acabamentos", value: "Natural, escovado" },
    ],
    advantages: [
      "Textura natural única",
      "Resistente ao gelo",
      "Antiderrapante natural",
      "Baixa manutenção",
    ],
    applications: ["Pavimentos exteriores", "Coberturas", "Fachadas", "Piscinas"],
    maintenance: "Limpeza periódica. Tratamento hidrofugante em exteriores.",
    gallery: ["/images/projects/standard-bank.jpg"],
    recommendedProducts: ["bert-27", "block-d70"],
  },
];

export function getStoneBySlug(slug: string): Stone | undefined {
  return stones.find((s) => s.slug === slug);
}
