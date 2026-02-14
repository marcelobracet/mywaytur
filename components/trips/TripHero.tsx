import Image from "next/image";
import Link from "next/link";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import type { Trip } from "@/lib/trips";

export function TripHero({
  locale,
  dict,
  trip,
}: {
  locale: Locale;
  dict: Dictionary;
  trip: Trip;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={trip.hero.image.src}
          alt={trip.hero.image.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-zinc-950/70 to-zinc-950" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80 transition hover:bg-white/10"
          >
            <span aria-hidden>←</span>
            <span>{dict.tripPage.backToHome}</span>
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            {trip.pills.slice(0, 3).map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          {trip.hero.title}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-sm leading-6 text-white/75 sm:text-lg">
          {trip.hero.subtitle}
        </p>
      </div>
    </section>
  );
}
