// Single source of truth for contact data. Change the number here and every
// CTA on the site follows.
export const WHATSAPP_NUMBER = "5555996468247"; // +55 (55) 99646-8247
export const WHATSAPP_DISPLAY = "(55) 99646-8247";

export const INSTAGRAM_URL = "https://www.instagram.com/prospecta_studio";
export const INSTAGRAM_HANDLE = "@prospecta_studio";

export const CTA_LABEL = "Solicitar análise gratuita";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Prospecta! Vim pelo site e quero solicitar a análise gratuita da minha empresa.";

export const interestMessage = (interest: string) => `${DEFAULT_WHATSAPP_MESSAGE} Tenho interesse em: ${interest}.`;

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Absolute ("/#...") so the menu also works from the service pages.
export const NAV_LINKS = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#plano", label: "Seu plano" },
  { href: "/#sites", label: "Sites" },
  { href: "/#quem-faz", label: "Quem faz" },
] as const;
