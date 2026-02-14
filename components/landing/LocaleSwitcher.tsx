"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";

import { LOCALES, type Locale } from "@/i18n/locales";

function replaceLocale(pathname: string, nextLocale: Locale) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${nextLocale}`;
  parts[0] = nextLocale;
  return `/${parts.join("/")}`;
}

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const pathname = usePathname();

  const otherLocale = useMemo(() => {
    return LOCALES.find((l) => l !== locale) ?? "en";
  }, [locale]);

  return (
    <button
      type="button"
      onClick={() => {
        const hash = window.location.hash;
        const nextPath = replaceLocale(pathname, otherLocale);
        document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; samesite=lax`;
        router.push(`${nextPath}${hash}`);
      }}
      className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/5 px-3 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
      aria-label="Switch language"
    >
      {locale === "pt-BR" ? "EN" : "PT"}
    </button>
  );
}
