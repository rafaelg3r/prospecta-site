import type { ServiceSlug } from "@/content/services";

// Illustrative combinations, not fixed packages: each company gets its own plan after the free analysis.
export type PlanExample = {
  slug: string;
  situation: string;
  pieces: { area: ServiceSlug; label: string }[];
};

export const planExamples: PlanExample[] = [
  {
    slug: "sem-site",
    situation: "Minha empresa ainda não tem site.",
    pieces: [
      { area: "web", label: "Site" },
      { area: "design", label: "Identidade visual" },
    ],
  },
  {
    slug: "instagram-parado",
    situation: "Meu Instagram não traz clientes.",
    pieces: [
      { area: "estrategia", label: "Planejamento de conteúdo" },
      { area: "design", label: "Posts e carrosséis" },
      { area: "video", label: "Roteiros e Reels" },
    ],
  },
  {
    slug: "visita-sem-contato",
    situation: "Recebo visitas, mas pouca gente chama.",
    pieces: [
      { area: "web", label: "Landing page" },
      { area: "estrategia", label: "Acompanhamento de métricas" },
    ],
  },
  {
    slug: "lancamento",
    situation: "Vou lançar ou reposicionar minha marca.",
    pieces: [
      { area: "estrategia", label: "Estratégia digital" },
      { area: "design", label: "Identidade visual" },
      { area: "web", label: "Site" },
      { area: "video", label: "Reels" },
    ],
  },
];

export const planGuarantees = ["Objetivo definido com você", "Métricas acordadas", "Proposta com escopo e valor"];
