import Image from "next/image";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id="top"
      data-analytics-section={dict.tracking.sections.hero}
      className="relative flex min-h-svh items-end overflow-hidden sm:items-center"
    >
      <div className="absolute inset-0">
        <Image
          src={dict.hero.backgroundImage.src}
          alt={dict.hero.backgroundImage.alt}
          fill
          priority
          className="object-cover opacity-90"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/75 to-zinc-950" />
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            <span>{dict.hero.eyebrow}</span>
          </div>

          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {dict.hero.title}
          </h1>
          <p className="mt-4 text-pretty text-base leading-7 text-white/75 sm:text-lg">
            {dict.hero.subtitle}
          </p>

          <ul className="mt-6 space-y-2 text-sm text-white/75">
            {dict.hero.bullets.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton
              locale={locale}
              dict={dict}
              label={dict.hero.primaryCta}
              eventLabel="hero"
            />
            <a
              href="#highlights"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {dict.hero.secondaryCta}
            </a>
          </div>

          <div className="mt-6 text-xs text-white/60">
            {dict.hero.trustLine} · {dict.common.whatsappSupportLabel}
          </div>
        </div>
      </div>
    </section>
  );
}
