"use client";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

export function FloatingWhatsApp({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 mx-auto max-w-6xl px-4 sm:hidden">
      <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-2 backdrop-blur">
        <WhatsAppButton
          locale={locale}
          dict={dict}
          label={dict.nav.cta}
          eventLabel="floating"
        />
      </div>
    </div>
  );
}
