export interface Treatment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  suitableStones: string[];
  duration: string;
  maintenance: string;
  faq: { question: string; answer: string }[];
}

export const treatments: Treatment[] = [
  {
    id: "lavagem",
    title: "Lavagem de Pedras",
    subtitle: "Limpeza profunda e preparação",
    description:
      "A lavagem é o primeiro passo essencial em qualquer tratamento de pedra natural. Remove sujidade, ceras antigas e resíduos que comprometem a aderência de novos tratamentos.",
    image: "/images/projects/kitchen-marble.png",
    benefits: [
      "Remove sujidade incrustada sem danificar o substrato",
      "Prepara a superfície para tratamentos subsequentes",
      "Revela a verdadeira cor e textura da pedra",
      "Prolonga a vida útil dos tratamentos aplicados",
    ],
    process: [
      {
        step: 1,
        title: "Avaliação",
        description: "Análise do tipo de pedra, estado e sujidade existente.",
      },
      {
        step: 2,
        title: "Proteção perimetral",
        description: "Proteção de áreas adjacentes e mobiliário.",
      },
      {
        step: 3,
        title: "Aplicação",
        description: "Aplicação de detergente específico com discos ou mop manual.",
      },
      {
        step: 4,
        title: "Enxaguamento",
        description: "Remoção completa de resíduos com água limpa.",
      },
    ],
    suitableStones: ["Mármore", "Granito", "Calcário", "Travertino", "Ardósia"],
    duration: "2–8 horas conforme área",
    maintenance: "Manutenção periódica com detergente neutro LEM 3.",
    faq: [
      {
        question: "Com que frequência devo lavar a pedra?",
        answer:
          "Em áreas residenciais, recomendamos limpeza profunda anual e manutenção semanal. Em ambientes comerciais, trimestral.",
      },
      {
        question: "Posso usar produtos domésticos?",
        answer:
          "Não recomendamos. Produtos ácidos ou alcalinos genéricos podem danificar permanentemente o acabamento.",
      },
    ],
  },
  {
    id: "impermeabilizacao",
    title: "Impermeabilização",
    subtitle: "Proteção contra água e óleos",
    description:
      "A impermeabilização cria uma barreira invisível que protege a pedra natural contra penetração de água, óleos e substâncias orgânicas, mantendo a respirabilidade do material.",
    image: "/images/projects/luxury-bathroom.jpg",
    benefits: [
      "Proteção duradoura contra manchas",
      "Mantém a respirabilidade da pedra",
      "Facilita a limpeza diária",
      "Preserva a estética original",
    ],
    process: [
      {
        step: 1,
        title: "Preparação",
        description: "Superfície completamente limpa e seca (24–48h).",
      },
      {
        step: 2,
        title: "Teste de absorção",
        description: "Verificação da porosidade para dosagem correta.",
      },
      {
        step: 3,
        title: "Aplicação",
        description: "Aplicação uniforme com rolo ou pistola.",
      },
      {
        step: 4,
        title: "Curagem",
        description: "Período de secagem de 4–6 horas antes de uso.",
      },
    ],
    suitableStones: ["Mármore", "Granito", "Calcário", "Travertino", "Quartzite"],
    duration: "4–12 horas conforme área",
    maintenance: "Reaplicação recomendada a cada 2–3 anos em áreas de uso intenso.",
    faq: [
      {
        question: "A impermeabilização altera a aparência?",
        answer:
          "Produtos premium como Block D-70 são invisíveis e não alteram cor nem brilho da pedra.",
      },
      {
        question: "É necessário em pedra nova?",
        answer:
          "Sim. Toda pedra natural, nova ou usada, beneficia de proteção preventiva.",
      },
    ],
  },
  {
    id: "polimento",
    title: "Polimento & Cristalização",
    subtitle: "Brilho espelhado duradouro",
    description:
      "O polimento e a cristalização transformam superfícies opacas ou desgastadas em acabamentos de brilho espelhado, criando uma camada protetora de cristais de carbonato de cálcio.",
    image: "/images/projects/standard-bank.jpg",
    benefits: [
      "Brilho espelhado de longa duração",
      "Camada protetora contra desgaste",
      "Recuperação de superfícies desgastadas",
      "Acabamento uniforme e elegante",
    ],
    process: [
      {
        step: 1,
        title: "Moagem",
        description: "Remoção de camadas desgastadas com discos diamantados.",
      },
      {
        step: 2,
        title: "Polimento progressivo",
        description: "Sequência de granulações até brilho desejado.",
      },
      {
        step: 3,
        title: "Cristalização",
        description: "Aplicação de cristalizador ácido com máquina.",
      },
      {
        step: 4,
        title: "Acabamento",
        description: "Limpeza final e inspeção de qualidade.",
      },
    ],
    suitableStones: ["Mármore", "Calcário", "Travertino"],
    duration: "1–3 dias conforme área e estado",
    maintenance: "Manutenção programada a cada 6–12 meses em áreas comerciais.",
    faq: [
      {
        question: "Qual a diferença entre polimento e cristalização?",
        answer:
          "O polimento remove material; a cristalização cria uma camada protetora química sobre a superfície.",
      },
    ],
  },
  {
    id: "recuperacao",
    title: "Recuperação de Pedras",
    subtitle: "Restauro de superfícies danificadas",
    description:
      "Recuperação integral de pedras riscadas, manchadas ou desgastadas pelo tempo. Moagem, polimento e vitrificação devolvem a pedra ao seu esplendor original.",
    image: "/images/projects/interior-luxury.png",
    benefits: [
      "Elimina riscos e arranhões profundos",
      "Remove manchas permanentes",
      "Restaura brilho original",
      "Alternativa económica à substituição",
    ],
    process: [
      {
        step: 1,
        title: "Diagnóstico",
        description: "Avaliação detalhada dos danos e viabilidade.",
      },
      {
        step: 2,
        title: "Moagem",
        description: "Remoção controlada de material danificado.",
      },
      {
        step: 3,
        title: "Polimento",
        description: "Restauro do acabamento original.",
      },
      {
        step: 4,
        title: "Proteção",
        description: "Impermeabilização e tratamento final.",
      },
    ],
    suitableStones: ["Mármore", "Granito", "Calcário", "Ardósia", "Xisto"],
    duration: "1–5 dias conforme extensão dos danos",
    maintenance: "Protocolo de manutenção personalizado após recuperação.",
    faq: [
      {
        question: "Vale a pena recuperar ou substituir?",
        answer:
          "Na maioria dos casos, a recuperação é 60–80% mais económica que a substituição, com resultados equivalentes.",
      },
    ],
  },
  {
    id: "manutencao",
    title: "Manutenção Programada",
    subtitle: "Preservação contínua do investimento",
    description:
      "Programas de manutenção personalizados para hotéis, edifícios comerciais e residências de luxo. Garantimos que a pedra mantém a sua beleza ao longo dos anos.",
    image: "/images/projects/kitchen-marble.png",
    benefits: [
      "Prevenção de degradação prematura",
      "Custo previsível e planeado",
      "Equipa dedicada e formada",
      "Relatórios periódicos de estado",
    ],
    process: [
      {
        step: 1,
        title: "Auditoria inicial",
        description: "Mapeamento completo de todas as superfícies.",
      },
      {
        step: 2,
        title: "Plano personalizado",
        description: "Calendário e protocolo adaptados ao uso.",
      },
      {
        step: 3,
        title: "Execução",
        description: "Intervenções programadas com mínima disrupção.",
      },
      {
        step: 4,
        title: "Relatório",
        description: "Documentação fotográfica e recomendações.",
      },
    ],
    suitableStones: ["Todas as pedras naturais"],
    duration: "Contratos anuais ou semestrais",
    maintenance: "Incluída no contrato de manutenção programada.",
    faq: [
      {
        question: "Qual a frequência ideal?",
        answer:
          "Hotéis e comerciais: mensal ou trimestral. Residências: semestral ou anual.",
      },
    ],
  },
];

export function getTreatmentById(id: string): Treatment | undefined {
  return treatments.find((t) => t.id === id);
}
