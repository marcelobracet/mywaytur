import type { Dictionary } from "@/i18n/types";
import { SectionHeader } from "@/components/landing/SectionHeader";

function Stars({ rating }: { rating: number }) {
  const safe = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className="flex items-center gap-1" aria-label={`${safe} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={
            i < safe
              ? "text-amber-200"
              : "text-white/20"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Initials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300/20 to-sky-400/20 ring-1 ring-white/10">
      <span className="text-xs font-semibold text-white/80">{initials}</span>
    </div>
  );
}

export function Testimonials({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="testimonials"
      data-analytics-section={dict.tracking.sections.testimonials}
      className="border-y border-white/10 bg-gradient-to-b from-zinc-950/70 to-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <SectionHeader title={dict.testimonials.title} subtitle={dict.testimonials.subtitle} />

        <div className="mt-8 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:mt-10 sm:grid sm:grid-cols-3 sm:overflow-visible">
          {dict.testimonials.items.map((t) => (
            <article
              key={t.name}
              className="min-w-[280px] snap-start rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 sm:min-w-0"
            >
              <div className="flex items-center gap-3">
                <Initials name={t.name} />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-white/60">{t.city}</div>
                </div>
              </div>

              <div className="mt-4">
                <Stars rating={t.rating} />
              </div>

              <p className="mt-4 text-sm leading-6 text-white/70">“{t.quote}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
