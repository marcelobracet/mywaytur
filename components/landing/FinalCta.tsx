import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

export function FinalCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section
      id="cta"
      data-analytics-section={dict.tracking.sections.finalCta}
      className="border-t border-white/10 bg-gradient-to-b from-zinc-950/70 to-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

          <div className="relative">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {dict.finalCta.title}
            </h2>
            <p className="mt-3 text-pretty text-sm leading-6 text-white/70 sm:text-base">
              {dict.finalCta.subtitle}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                locale={locale}
                dict={dict}
                label={dict.finalCta.cta}
                eventLabel="final_cta"
              />
              <div className="text-xs text-white/60">{dict.finalCta.note}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
