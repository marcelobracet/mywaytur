import Image from "next/image";

import type { Dictionary } from "@/i18n/types";
import type { Trip } from "@/lib/trips";

export function TripDetails({ dict, trip }: { dict: Dictionary; trip: Trip }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {dict.tripPage.itineraryTitle}
          </h2>
          <div className="mt-5 space-y-4">
            {trip.itinerary.map((day) => (
              <div
                key={day.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="text-sm font-semibold text-white">
                  {day.title}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  {day.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {dict.tripPage.stopsTitle}
          </h2>
          <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <ul className="space-y-2 text-sm text-white/70">
              {trip.stops.map((stop) => (
                <li key={stop} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
                  <span>{stop}</span>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="mt-10 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {dict.tripPage.overviewTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/70">
            {dict.tripPage.overviewSubtitle}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {trip.gallery.slice(0, 3).map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 33vw, 200px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {dict.tripPage.hotelsTitle}
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {trip.hotels.map((hotel) => (
            <article
              key={hotel.name}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-white/20"
            >
              <div className="relative h-40 w-full">
                <Image
                  src={hotel.image.src}
                  alt={hotel.image.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/10 to-zinc-950/70" />
              </div>
              <div className="p-5">
                <div className="text-sm font-semibold text-white">
                  {hotel.name}
                </div>
                {hotel.neighborhood ? (
                  <div className="mt-1 text-xs text-white/60">
                    {hotel.neighborhood}
                  </div>
                ) : null}
                <p className="mt-3 text-sm leading-6 text-white/70">
                  {hotel.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
