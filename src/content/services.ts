// Source: Notion > Prospecta Work > Serviços, the
// area pages (Web Development, Design Studio, Vídeo & Roteiros, Estratégia
// Digital) and Processos da Prospecta > SOPs & Checklists (process steps).

export type ServiceSlug = "web" | "design" | "video" | "estrategia";

export type ServiceOffer = {
  name: string;
  /** Shorter label for tight spots (floating tags on the area page). */
  short?: string;
  description: string;
  /** Size of the project in a few words (site cards). */
  scope?: string;
};

export type ServiceCategory = {
  slug: ServiceSlug;
  name: string;
  description: string;
  offers: ServiceOffer[];
  // Area page (/servicos/[slug])
  seoTitle: string;
  headline: string;
  /** Last words of the headline, set in violet italic. */
  headlineAccent: string;
  intro: string;
  process: string[];
  toolkit: { title: string; items: string[] };
  /** Team member slug, see src/content/team.ts. */
  owner: "rafael" | "alison";
  inPlan: string;
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "web",
    name: "Web",
    description: "Sites e páginas pensados para transformar visita em contato.",
    seoTitle: "Criação de sites e landing pages",
    headline: "Sites que transformam visita em",
    headlineAccent: "contato.",
    intro:
      "Landing pages, sites e projetos sob medida para quem chega pelo Google, pelo Instagram ou por indicação encontrar rápido o que procura e falar com você.",
    offers: [
      {
        name: "Landing Page",
        description: "Uma página focada em uma oferta e em um único próximo passo.",
        scope: "1 página, 1 oferta",
      },
      {
        name: "Site com mais páginas",
        short: "Mais páginas",
        description: "Mais de uma página, com os recursos que o seu negócio precisa.",
        scope: "Mais de uma página",
      },
      {
        name: "Site completo",
        description: "O site institucional inteiro: quem você é, o que oferece e como falar com você.",
        scope: "Site institucional inteiro",
      },
      {
        name: "Projeto web sob medida",
        short: "Sob medida",
        description: "Web apps e sistemas feitos do zero para uma necessidade específica.",
        scope: "Web app ou sistema",
      },
    ],
    process: ["Briefing", "Arquitetura", "Wireframe", "Design", "Desenvolvimento", "Conteúdo", "Responsividade", "SEO", "Testes", "Revisão", "Deploy"],
    toolkit: { title: "Em todo site", items: ["SEO", "Performance", "Responsividade", "Integrações", "Deploy", "Manutenção"] },
    owner: "rafael",
    inPlan: "Um site rende mais com design, conteúdo e estratégia trabalhando a favor dele.",
  },
  {
    slug: "estrategia",
    name: "Estratégia",
    description: "Clareza sobre onde sua marca está e para onde ela precisa ir.",
    seoTitle: "Estratégia digital para empresas",
    headline: "Um plano claro antes de",
    headlineAccent: "produzir.",
    intro:
      "Entendemos seu mercado, seu público e seus concorrentes para decidir onde investir, o que comunicar e como medir o resultado.",
    offers: [
      {
        name: "Estratégia Digital",
        description: "Posicionamento, canais e metas claras para a sua marca.",
      },
      {
        name: "Planejamento de conteúdo",
        description: "Pilares e calendário editorial para saber o que publicar e por quê.",
      },
      {
        name: "Acompanhamento de métricas",
        description: "Números revisados com você para decidir o próximo passo.",
      },
    ],
    process: ["Análise", "Estratégia", "Plano de ação", "Métricas"],
    toolkit: {
      title: "No que trabalhamos",
      items: [
        "Pesquisa de mercado",
        "Concorrentes",
        "Personas",
        "ICP",
        "Posicionamento",
        "Pilares de conteúdo",
        "Funil",
        "Aquisição",
        "Conversão",
        "CTAs",
        "Calendário editorial",
      ],
    },
    owner: "alison",
    inPlan: "A estratégia dá direção ao site, aos posts e aos vídeos do seu plano.",
  },
  {
    slug: "design",
    name: "Design",
    description: "Visual consistente, que faz sua marca ser lembrada.",
    seoTitle: "Design de posts, carrosséis e identidade visual",
    headline: "Um visual que faz sua marca ser",
    headlineAccent: "lembrada.",
    intro:
      "Posts, carrosséis e identidade visual falando a mesma língua, para o seu perfil ter cara de marca do primeiro ao último post.",
    offers: [
      {
        name: "Post profissional",
        description: "Uma peça pronta para o feed, com copy e direção visual.",
      },
      {
        name: "Carrossel",
        description: "Conteúdo em sequência, pensado para ser salvo e compartilhado.",
      },
      {
        name: "Identidade visual",
        description: "Cores, tipografia e elementos que dão cara própria à sua marca.",
      },
    ],
    process: ["Briefing", "Estratégia", "Copy", "Conceito", "Design", "Revisão", "Aprovação", "Entrega"],
    toolkit: {
      title: "No dia a dia",
      items: ["Posts", "Carrosséis", "Identidades visuais", "Direção visual", "Referências", "Biblioteca visual"],
    },
    owner: "rafael",
    inPlan: "Posts e carrosséis funcionam melhor com planejamento por trás.",
  },
  {
    slug: "video",
    name: "Vídeo",
    description: "Roteiro e edição para Reels que prendem a atenção.",
    seoTitle: "Roteiro e edição de Reels",
    headline: "Reels que seguram a",
    headlineAccent: "atenção.",
    intro:
      "Do roteiro à edição: a ideia, o gancho dos primeiros segundos e a chamada para ação, prontos para publicar no seu perfil.",
    offers: [
      {
        name: "Roteiro",
        description: "A ideia, o gancho e a chamada para ação escritos para o seu público.",
      },
      {
        name: "Edição de Reel",
        description: "Corte, ritmo e acabamento pensados para o formato vertical.",
      },
    ],
    process: ["Ideia", "Hook", "Roteiro", "Gravação", "Edição", "Revisão", "Aprovação", "Entrega"],
    toolkit: { title: "Em cada vídeo", items: ["Roteiros", "Hooks", "CTAs", "Storytelling", "Edição", "Referências"] },
    owner: "alison",
    inPlan: "Roteiros e Reels ganham força junto com os posts e a estratégia.",
  },
];

export const serviceHref = (slug: ServiceSlug) => `/servicos/${slug}`;

export const marqueeItems = [
  "Sites",
  "Landing Pages",
  "Identidade Visual",
  "Posts",
  "Carrosséis",
  "Roteiros",
  "Reels",
  "Estratégia Digital",
];
