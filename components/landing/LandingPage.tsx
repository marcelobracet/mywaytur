import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";

import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { Highlights } from "@/components/landing/Highlights";
import { Experiences } from "@/components/landing/Experiences";
import { Testimonials } from "@/components/landing/Testimonials";
import { Objections } from "@/components/landing/Objections";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloatingButton } from "@/components/landing/WhatsAppFloatingButton";

export function LandingPage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="min-h-dvh bg-zinc-950 text-white">
      <Header locale={locale} dict={dict} />
      <main>
        <Hero locale={locale} dict={dict} />
        <Benefits dict={dict} />
        <Highlights dict={dict} />
        <Experiences dict={dict} locale={locale} />
        <Testimonials dict={dict} />
        <Objections dict={dict} locale={locale} />
        <FinalCta locale={locale} dict={dict} />
      </main>
      <Footer dict={dict} />
      <WhatsAppFloatingButton locale={locale} dict={dict} />
    </div>
  );
}
