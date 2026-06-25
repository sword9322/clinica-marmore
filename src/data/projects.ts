import type { ProjectCategory } from "./navigation";

export interface Project {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "Todos">;
  location: string;
  year: number;
  description: string;
  excerpt: string;
  image: string;
  gallery: string[];
  materials: string[];
  services: string[];
  featured?: boolean;
  aspectRatio?: "portrait" | "landscape" | "square";
}

export const projects: Project[] = [
  {
    slug: "standard-bank-angola",
    title: "Standard Bank Angola",
    category: "Corporativo",
    location: "Luanda, Angola",
    year: 2022,
    description:
      "Receção corporativa de referência com pavimento e balcão em mármore cinza polido. Projeto integral de tratamento, polimento e proteção de superfícies em ambiente de alto tráfego com exigência estética máxima.",
    excerpt: "Receção corporativa com mármore polido de alto tráfego.",
    image: "/images/projects/standard-bank.jpg",
    gallery: ["/images/projects/standard-bank.jpg"],
    materials: ["Mármore Cinza", "Granito Polido"],
    services: ["Polimento", "Tratamento", "Impermeabilização", "Manutenção"],
    featured: true,
    aspectRatio: "landscape",
  },
  {
    slug: "cms-advogados-estremoz",
    title: "CMS Advogados – Estremoz",
    category: "Outras Obras",
    location: "Estremoz, Portugal",
    year: 2021,
    description:
      "Tratamento e polimento de pavimentos em mármore de Estremoz em espaço histórico e contemporâneo. Intervenção no átrio principal com escadaria monumental, pavimento em pedra polida com embutidos em azulejo, e áreas comuns com mármore branco em ambientes de representação.",
    excerpt: "Mármore de Estremoz em átrio histórico e lobby contemporâneo.",
    image: "/images/projects/cms-advogados-estremoz-hall.jpg",
    gallery: [
      "/images/projects/cms-advogados-estremoz-hall.jpg",
      "/images/projects/cms-advogados-estremoz-lobby.jpg",
    ],
    materials: ["Mármore de Estremoz", "Mármore Branco"],
    services: ["Polimento", "Tratamento", "Impermeabilização", "Manutenção"],
    featured: true,
    aspectRatio: "portrait",
  },
  {
    slug: "clinica-bf",
    title: "Clínica BF",
    category: "Outras Obras",
    location: "Lisboa, Portugal",
    year: 2023,
    description:
      "Balcão de receção monolítico em mármore branco com veios cinza em book-match. Fabricação, instalação e tratamento de superfície para clínica de cirurgia plástica reconstructiva e estética Baptista Fernandes.",
    excerpt: "Balcão de receção em mármore book-match para clínica de luxo.",
    image: "/images/projects/clinica-bf.jpg",
    gallery: ["/images/projects/clinica-bf.jpg"],
    materials: ["Mármore Branco"],
    services: ["Corte", "Polimento", "Impermeabilização", "Instalação"],
    featured: true,
    aspectRatio: "landscape",
  },
  {
    slug: "hotel-mirage",
    title: "Hotel Mirage",
    category: "Hotéis",
    location: "Portugal",
    year: 2022,
    description:
      "Tratamento e manutenção de superfícies em pedra natural em hotel de luxo. Intervenção em áreas comuns e quartos com acabamentos premium e protocolo de conservação contínua.",
    excerpt: "Tratamento de pedra natural em hotel de luxo.",
    image: "/images/projects/hotel-mirage.jpg",
    gallery: ["/images/projects/hotel-mirage.jpg"],
    materials: ["Mármore", "Pedra Natural"],
    services: ["Manutenção", "Tratamento", "Impermeabilização"],
    aspectRatio: "portrait",
  },
  {
    slug: "kpmg",
    title: "KPMG",
    category: "Corporativo",
    location: "Lisboa, Portugal",
    year: 2023,
    description:
      "Mesa de centro monolítica em mármore branco para espaço corporativo de referência. Corte, polimento e tratamento anti-manchas para uso intensivo em ambiente de coworking premium.",
    excerpt: "Mesa monolítica em mármore para escritório corporativo.",
    image: "/images/projects/kpmg.jpg",
    gallery: ["/images/projects/kpmg.jpg"],
    materials: ["Mármore Branco"],
    services: ["Corte", "Polimento", "Impermeabilização"],
    aspectRatio: "landscape",
  },
  {
    slug: "suite-banho-travertino",
    title: "Suite de Banho em Travertino",
    category: "Casas de Banho",
    location: "Lisboa, Portugal",
    year: 2023,
    description:
      "Casa de banho de luxo com lavatório monolítico em travertino, acabamentos em mosaico e iluminação cenográfica. Restauro e tratamento de pedra natural com produtos premium Bellinzoni.",
    excerpt: "Lavatório monolítico em travertino com acabamentos de luxo.",
    image: "/images/projects/luxury-bathroom.jpg",
    gallery: ["/images/projects/luxury-bathroom.jpg"],
    materials: ["Travertino", "Mosaico Cerâmico"],
    services: ["Lavagem", "Impermeabilização", "Manutenção"],
    aspectRatio: "portrait",
  },
  {
    slug: "cozinha-marmore-calacatta",
    title: "Cozinha em Mármore Calacatta",
    category: "Cozinhas",
    location: "Cascais, Portugal",
    year: 2024,
    description:
      "Bancada e revestimento em mármore branco com veios cinza. Corte personalizado, polimento espelhado e tratamento anti-manchas para uso diário intensivo.",
    excerpt: "Bancada em mármore Calacatta com polimento espelhado.",
    image: "/images/projects/kitchen-marble.png",
    gallery: ["/images/projects/kitchen-marble.png"],
    materials: ["Mármore Calacatta", "Aço Inox"],
    services: ["Corte", "Polimento", "Impermeabilização"],
    aspectRatio: "landscape",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const current = getProjectBySlug(currentSlug);
  if (!current) return projects.slice(0, limit);
  return projects
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
