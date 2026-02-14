import Image from "next/image";
import Link from "next/link";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { getTrips } from "@/lib/trips";

export function Experiences({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const trips = getTrips(locale);

  return (
    <section
      id="experiences"
      data-analytics-section={dict.tracking.sections.experiences}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <SectionHeader title={dict.experiences.title} subtitle={dict.experiences.subtitle} />

      <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
        {trips.map((trip) => (
          <Link
            key={trip.slug}
            href={`/${locale}/trips/${trip.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-white/20 hover:bg-white/[0.05]"
          >
            <div className="relative h-44 w-full sm:h-52">
              <Image
                src={trip.hero.image.src}
                alt={trip.hero.image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/10 via-zinc-950/40 to-zinc-950" />
            </div>

            <div className="p-5">
              <div className="flex flex-wrap gap-2">
                {trip.pills.slice(0, 2).map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                {trip.hero.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/70">
                {trip.hero.subtitle}
              </p>

              <div className="mt-5 flex items-center justify-between text-xs text-white/60">
                <span>{dict.tripPage.overviewTitle}</span>
                <span className="transition group-hover:text-white">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
