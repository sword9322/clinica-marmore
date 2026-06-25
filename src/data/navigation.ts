export const mainNav = [
  { label: "Início", href: "/" },
  { label: "Empresa", href: "/empresa" },
  { label: "Projetos", href: "/projetos" },
  { label: "Pedras", href: "/pedras" },
  { label: "Tratamentos", href: "/tratamentos" },
  { label: "Produtos", href: "/produtos" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const footerNav = {
  empresa: [
    { label: "Sobre nós", href: "/empresa" },
    { label: "Processo", href: "/empresa#processo" },
    { label: "Valores", href: "/empresa#valores" },
  ],
  servicos: [
    { label: "Tratamentos", href: "/tratamentos" },
    { label: "Polimento", href: "/tratamentos#polimento" },
    { label: "Impermeabilização", href: "/tratamentos#impermeabilizacao" },
    { label: "Recuperação", href: "/tratamentos#recuperacao" },
  ],
  recursos: [
    { label: "Projetos", href: "/projetos" },
    { label: "Pedras", href: "/pedras" },
    { label: "Produtos", href: "/produtos" },
    { label: "Contacto", href: "/contacto" },
  ],
};

export const projectCategories = [
  "Todos",
  "Residencial",
  "Comercial",
  "Hotéis",
  "Restaurantes",
  "Casas de Banho",
  "Cozinhas",
  "Interiores de Luxo",
  "Corporativo",
  "Outras Obras",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const productCategories = [
  "Todos",
  "Limpeza",
  "Proteção",
  "Polimento",
  "Impermeabilização",
  "Manutenção",
  "Recuperação",
] as const;

export type ProductCategory = (typeof productCategories)[number];
