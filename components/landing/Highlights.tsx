import type { Dictionary } from "@/i18n/types";

export function Highlights({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="highlights"
      data-analytics-section={dict.tracking.sections.highlights}
      className="border-y border-white/10 bg-gradient-to-b from-zinc-950 to-zinc-950/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {dict.highlights.title}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-6 text-white/70 sm:text-base">
            {dict.highlights.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
          {dict.highlights.cards.map((card) => (
            <article
              key={card.title}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-sky-400/15 blur-2xl" />
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
                {card.tag}
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
