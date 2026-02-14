import { notFound } from "next/navigation";

import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, LOCALES, type Locale } from "@/i18n/locales";
import { getTrip, getTrips } from "@/lib/trips";

import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloatingButton } from "@/components/landing/WhatsAppFloatingButton";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

import { TripHero } from "@/components/trips/TripHero";
import { TripDetails } from "@/components/trips/TripDetails";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getTrips(locale).map((trip) => ({
      locale,
      slug: trip.slug,
    }))
  );
}

export default async function TripPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const trip = getTrip(locale, slug);
  if (!trip) notFound();

  const message = `${dict.whatsapp.message}\n\n${dict.common.fromSiteLabel}: /${locale}/trips/${slug}\nDestino: ${trip.hero.title}`;

  return (
    <div className="min-h-dvh bg-zinc-950 text-white">
      <Header locale={locale} dict={dict} />
      <main>
        <TripHero locale={locale} dict={dict} trip={trip} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="-mt-6 sm:-mt-8">
            <div className="inline-flex rounded-3xl border border-white/10 bg-zinc-950/70 p-2 backdrop-blur">
              <WhatsAppButton
                locale={locale as Locale}
                dict={dict}
                label={dict.tripPage.whatsAppCta}
                eventLabel="trip_page"
                variant="primary"
                messageOverride={message}
              />
            </div>
          </div>
        </div>
        <TripDetails dict={dict} trip={trip} />
      </main>
      <Footer dict={dict} />
      <WhatsAppFloatingButton locale={locale as Locale} dict={dict} />
    </div>
  );
}
