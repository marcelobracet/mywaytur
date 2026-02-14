import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

export function Objections({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  return (
    <section
      id="objections"
      data-analytics-section={dict.tracking.sections.objections}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {dict.objections.title}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-6 text-white/70 sm:text-base">
            {dict.objections.subtitle}
          </p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <div className="text-base font-semibold text-white">
              {dict.objections.ctaTitle}
            </div>
            <div className="mt-2 text-sm leading-6 text-white/70">
              {dict.objections.ctaSubtitle}
            </div>
            <div className="mt-5">
              <WhatsAppButton
                locale={locale}
                dict={dict}
                label={dict.objections.ctaButton}
                eventLabel="objections_cta"
                variant="ghost"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {dict.objections.points.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20"
            >
              <h3 className="text-base font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
