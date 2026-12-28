"use client";

import { ChartLineUp, FileText, Target } from "@phosphor-icons/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { OrbitDot } from "@/components/brand/OrbitDot";
import { ProspectaMark } from "@/components/brand/ProspectaMark";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_ICONS } from "@/components/ui/service-icons";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { planExamples, planGuarantees, type PlanExample } from "@/content/plan";
import { serviceCategories } from "@/content/services";
import { cn } from "@/lib/cn";

// One orbit per service area; the ones in the plan light up in the area's own color.
const RINGS = serviceCategories.map((c, i) => {
  const rx = 150 + i * 66;
  return { ...c, rx, ry: Math.round(rx * 0.4) };
});

const GUARANTEE_ICONS = [Target, ChartLineUp, FileText];

// Decorative mirror of the example in view; the list itself carries the content.
function PlanOrbit({ example }: { example: PlanExample }) {
  const inPlan = (slug: string) => example.pieces.some((p) => p.area === slug);

  return (
    <div aria-hidden>
      <div className="relative aspect-[80/54] w-full">
        <svg viewBox="-400 -270 800 540" className="absolute inset-0 h-full w-full overflow-visible">
          <g transform="rotate(-30)" fill="none">
            {RINGS.map((r) => (
              <g key={r.slug} data-area={r.slug}>
                <ellipse rx={r.rx} ry={r.ry} stroke="rgb(237 236 242 / 0.13)" strokeWidth="1.3" strokeDasharray="3 9" />
                <ellipse
                  rx={r.rx}
                  ry={r.ry}
                  stroke="var(--color-accent)"
                  strokeWidth="2.6"
                  className="transition-opacity duration-700 ease-out-expo"
                  style={{ opacity: inPlan(r.slug) ? 1 : 0 }}
                />
              </g>
            ))}
          </g>
        </svg>
        {RINGS.map((r, i) => (
          <div
            key={r.slug}
            data-area={r.slug}
            className="absolute inset-0 transition-opacity duration-700 ease-out-expo"
            style={{ opacity: inPlan(r.slug) ? 1 : 0 }}
          >
            <OrbitDot rx={r.rx} ry={r.ry} r={9} unitsWide={800} tilt={-30} angle={150 + i * 80} duration={14 + i * 2} color="var(--color-accent-light)" />
          </div>
        ))}
        <div className="absolute left-1/2 top-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2">
          <ProspectaMark className="h-auto w-full" />
        </div>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-2">
        {RINGS.map((r) => (
          <li
            key={r.slug}
            data-area={r.slug}
            className={cn(
              "flex items-center gap-2 font-display text-lg font-semibold transition-colors duration-700",
              inPlan(r.slug) ? "text-ink" : "text-faint",
            )}
          >
            <span className={cn("size-2 rounded-full transition-colors duration-700", inPlan(r.slug) ? "bg-accent" : "bg-white/15")} />
            {r.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExampleRow({ example, index, onActive }: { example: PlanExample; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} className="py-9 md:py-12">
      <h3 className="max-w-[24ch] text-balance font-display text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
        {example.situation}
      </h3>
      <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Serviços que podem entrar no plano">
        {example.pieces.map((piece) => {
          const Icon = SERVICE_ICONS[piece.area];
          return (
            <li
              key={piece.label}
              data-area={piece.area}
              className="inline-flex items-center gap-2.5 rounded-full border border-accent/35 px-4 py-2.5 font-medium text-ink"
            >
              <Icon weight="light" className="size-5 shrink-0 text-accent" aria-hidden />
              {piece.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Plan() {
  const [active, setActive] = useState(0);

  return (
    <section id="plano" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink">
            <SplitText>
              Cada empresa recebe um plano <span className="text-violet pr-[0.06em] font-light italic">diferente.</span>
            </SplitText>
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mute">
            A análise mostra o que está faltando, e o plano reúne só os serviços que resolvem isso. Veja alguns exemplos.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50dvh-13rem)]">
              <PlanOrbit example={planExamples[active]} />
            </div>
          </div>

          <ul className="divide-y divide-white/10 border-y border-white/10">
            {planExamples.map((example, i) => (
              <Reveal as="li" key={example.slug}>
                <ExampleRow example={example} index={i} onActive={setActive} />
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="card-accent mt-12 flex flex-col gap-8 rounded-3xl p-7 sm:p-10 md:mt-16 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="max-w-[26ch] text-balance font-display text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
              Descubra o que faz sentido para a sua empresa.
            </p>
            <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-7" aria-label="Todo plano tem">
              {planGuarantees.map((g, i) => {
                const Icon = GUARANTEE_ICONS[i];
                return (
                  <li key={g} className="flex items-center gap-2.5 text-white/85">
                    <Icon weight="light" className="size-5 shrink-0" aria-hidden />
                    {g}
                  </li>
                );
              })}
            </ul>
          </div>
          <WhatsAppButton variant="light" className="self-start lg:self-auto" />
        </Reveal>
      </div>
    </section>
  );
}
