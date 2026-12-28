import { AreaLinks } from "@/components/sections/AreaLinks";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Marquee } from "@/components/sections/Marquee";
import { Plan } from "@/components/sections/Plan";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Sites } from "@/components/sections/Sites";
import { Team } from "@/components/sections/Team";
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Prospecta Studio",
  description: "Agência de design e presença digital: análise gratuita da empresa e planos personalizados com sites, design, vídeo e estratégia.",
  telephone: `+${WHATSAPP_NUMBER}`,
  sameAs: [INSTAGRAM_URL],
  areaServed: "BR",
};

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Process />
        <AreaLinks />
        <Plan />
        <Marquee />
        <Manifesto />
        <Services />
        <Sites />
        <Team />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
