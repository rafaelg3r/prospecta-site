import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

const TOPICS = [
  "Contexto da empresa",
  "Público",
  "Posicionamento",
  "Concorrentes",
  "Presença digital atual",
  "Oportunidades",
];

// What the free analysis looks at before a plan is recommended.
export function AnalysisMap() {
  return (
    <Reveal className="relative mx-auto max-w-5xl">
      <div className="card-area overflow-hidden rounded-3xl">
        <p className="flex items-center gap-3 border-b border-white/10 px-7 py-6 font-display text-xl font-semibold text-ink sm:px-10">
          <MagnifyingGlass weight="light" className="size-7 text-accent" aria-hidden />
          O que olhamos na análise
        </p>
        <ul className="grid gap-x-12 px-7 py-4 sm:px-10 sm:py-6 md:grid-cols-2">
          {TOPICS.map((topic) => (
            <li
              key={topic}
              className="border-b border-dashed border-white/10 py-4 font-display text-lg font-medium text-ink last:border-0 sm:text-xl md:[&:nth-last-child(2)]:border-0"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
