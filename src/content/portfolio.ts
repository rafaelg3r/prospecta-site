// Real work by Rafael C. Vedana (Prospecta Studio). Screenshots in public/work/.

export type WebProject = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  url: string;
  image: string;
};

export const webProjects: WebProject[] = [
  {
    slug: "domhygino",
    name: "Dom Hygino",
    kind: "Site institucional",
    summary: "Rede de franquias de carnes premium. UX de alto padrão para apresentar cortes, lojas e franquia.",
    url: "https://domhygino.com.br/",
    image: "/work/site-domhygino.webp",
  },
  {
    slug: "loom",
    name: "Loom",
    kind: "Landing page",
    summary: "Showroom de iluminação, automação e áudio e vídeo em Santa Rosa. Fotos em tela cheia para mostrar os ambientes.",
    url: "https://loom-next.vercel.app/",
    image: "/work/site-loom.webp",
  },
  {
    slug: "cristina",
    name: "Cristina da Costa",
    kind: "Site profissional",
    summary: "Terapeuta hipnóloga. Visual acolhedor e foco em levar o visitante a agendar o atendimento.",
    url: "https://cristinadacostaterapeuta.com.br/",
    image: "/work/site-cristina.webp",
  },
];

export type DesignPiece = { slug: string; title: string; image: string; large: string };

// From @rafaeldacostadesign, @prospecta_studio (Confiança) and Plenora (Controle) (768x960 cards and 1440x1800 enlarged, from the 2160x2700 originals).
export const designPieces: DesignPiece[] = [
  { slug: "velocidade", title: "Velocidade", image: "/work/post-velocidade.webp", large: "/work/post-velocidade-lg.webp" },
  { slug: "presente", title: "Presente", image: "/work/post-presente.webp", large: "/work/post-presente-lg.webp" },
  { slug: "vibecoder", title: "Vibecoder", image: "/work/post-vibecoder.webp", large: "/work/post-vibecoder-lg.webp" },
  { slug: "skills", title: "Skills", image: "/work/post-skills.webp", large: "/work/post-skills-lg.webp" },
  { slug: "controle", title: "Controle", image: "/work/post-controle.webp", large: "/work/post-controle-lg.webp" },
  { slug: "confianca", title: "Confiança", image: "/work/post-confianca.webp", large: "/work/post-confianca-lg.webp" },
  { slug: "autentico", title: "Autêntico", image: "/work/post-autentico.webp", large: "/work/post-autentico-lg.webp" },
];

export const DESIGN_INSTAGRAM_URL = "https://www.instagram.com/rafaeldacostadesign/";
