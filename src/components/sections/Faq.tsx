import { Plus } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

const FAQ = [
  {
    q: "A análise é gratuita mesmo?",
    a: "Sim. Você não paga pela análise e só contrata se o plano fizer sentido para a sua empresa.",
  },
  {
    q: "O que vocês analisam?",
    a: "Seu negócio, seu público, seus concorrentes e sua presença digital atual, como site e redes sociais. Com isso, vemos o que já funciona e o que falta.",
  },
  {
    q: "Como é montado o plano personalizado?",
    a: "A análise mostra o que falta, e escolhemos os serviços a partir disso. Pode ser um projeto único, como um site, ou um acompanhamento mensal.",
  },
  {
    q: "Já sei o que quero. Posso pedir só um serviço?",
    a: "Pode. Conte no WhatsApp o que você quer, e montamos um plano só com esse serviço.",
  },
  {
    q: "Quanto custa?",
    a: "Depende do que entra no seu plano. Depois da análise, você recebe uma proposta com o escopo e o valor antes de decidir.",
  },
  {
    q: "Como vocês medem o resultado?",
    a: "Antes de começar, definimos com você o objetivo e as métricas que importam. Depois, revisamos os números em uma cadência combinada e ajustamos a estratégia.",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-display text-[0.85rem] font-light uppercase italic tracking-[0.42em] text-mute">Dúvidas frequentes</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink">
            <SplitText>
              Antes de chamar no <span className="text-violet pr-[0.06em] font-light italic">WhatsApp.</span>
            </SplitText>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-t border-white/10">
            {FAQ.map((item) => (
              <details key={item.q} className="faq group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-display text-xl font-semibold text-ink transition-colors duration-300 hover:text-brand-200 sm:text-2xl">
                  {item.q}
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-brand-300 transition-[transform,background-color,border-color,color] duration-500 ease-out-expo group-open:rotate-45 group-open:border-brand-300 group-open:bg-brand-300 group-open:text-void">
                    <Plus weight="bold" className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="max-w-[60ch] pb-8 text-lg leading-relaxed text-mute">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
