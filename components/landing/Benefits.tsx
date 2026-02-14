import type { Dictionary } from "@/i18n/types";

function BenefitIcon({ index }: { index: number }) {
  const common = "h-10 w-10 rounded-2xl ring-1 ring-white/10";
  if (index % 4 === 0)
    return <div className={`${common} bg-emerald-300/15`} />;
  if (index % 4 === 1) return <div className={`${common} bg-sky-300/15`} />;
  if (index % 4 === 2)
    return <div className={`${common} bg-fuchsia-300/15`} />;
  return <div className={`${common} bg-amber-300/15`} />;
}

export function Benefits({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="benefits"
      data-analytics-section={dict.tracking.sections.benefits}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="max-w-2xl">
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {dict.benefits.title}
        </h2>
        <p className="mt-3 text-pretty text-sm leading-6 text-white/70 sm:text-base">
          {dict.benefits.subtitle}
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
        {dict.benefits.items.map((item, index) => (
          <div
            key={item.title}
            className="group rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.05]"
          >
            <BenefitIcon index={index} />
            <h3 className="mt-4 text-base font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
