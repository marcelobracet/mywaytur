"use client";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { buildWhatsAppLink, getWhatsAppPhone } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton({
  locale,
  dict,
  label,
  eventLabel,
  variant = "primary",
  messageOverride,
}: {
  locale: Locale;
  dict: Dictionary;
  label: string;
  eventLabel: string;
  variant?: "primary" | "compact" | "ghost";
  messageOverride?: string;
}) {
  const phone = getWhatsAppPhone();
  const message = messageOverride ?? dict.whatsapp.message;
  const href = buildWhatsAppLink({ phone, message });

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60";

  const styles =
    variant === "compact"
      ? "h-10 px-4 text-sm bg-emerald-400 text-zinc-950 hover:bg-emerald-300"
      : variant === "ghost"
        ? "h-12 px-6 text-sm border border-white/15 bg-white/5 text-white hover:bg-white/10"
        : "h-12 px-6 text-sm bg-gradient-to-r from-emerald-300 to-sky-400 text-zinc-950 hover:from-emerald-200 hover:to-sky-300";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (!phone) console.warn(dict.common.whatsappMissingNumber);
        trackEvent({
          eventName: "whatsapp_click",
          category: "conversion",
          label: eventLabel,
          metadata: { locale },
        });
      }}
      className={`${base} ${styles}`}
      aria-label={label}
      aria-disabled={!phone}
    >
      <span className="text-base">{label}</span>
      <span className="inline-flex h-2 w-2 rounded-full bg-zinc-950/30" />
    </a>
  );
}
