"use client";

import Image from "next/image";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { buildWhatsAppLink, getWhatsAppPhone } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppFloatingButton({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const phone = getWhatsAppPhone();

  return (
    <button
      type="button"
      onClick={() => {
        const url = typeof window !== "undefined" ? window.location.href : "";
        const message = `${dict.whatsapp.message}\n\n${dict.common.fromSiteLabel}: ${url}`;
        const href = buildWhatsAppLink({ phone, message });

        trackEvent({
          eventName: "whatsapp_click",
          category: "conversion",
          label: "floating_bottom_right",
          metadata: { locale, url },
        });

        window.open(href, "_blank", "noopener,noreferrer");
      }}
      className={
        "fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400 shadow-lg shadow-black/30 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))] sm:h-16 sm:w-16 " +
        (!phone ? " opacity-60" : "")
      }
      aria-label={dict.nav.cta}
      aria-disabled={!phone}
    >
      <span className="relative h-7 w-7 sm:h-8 sm:w-8">
        <Image
          src="/whatsapp.svg"
          alt=""
          fill
          sizes="32px"
          className="object-contain"
          unoptimized
        />
      </span>
    </button>
  );
}
