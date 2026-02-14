"use client";

import Link from "next/link";
import Image from "next/image";

import mywayturLogo from "@/public/images/mywaytur.webp";

import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/locales";
import { LocaleSwitcher } from "@/components/landing/LocaleSwitcher";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href={`/${locale}`} className="group inline-flex items-center gap-2">
          <span className="relative h-8 w-[132px] sm:h-9 sm:w-[156px]">
            <Image
              src={mywayturLogo}
              alt={dict.brand.name}
              fill
              priority
              sizes="(max-width: 640px) 132px, 156px"
              className="object-contain"
            />
          </span>
          <span className="sr-only">{dict.brand.tagline}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-white/75 sm:flex">
          <a className="hover:text-white" href="#benefits">
            {dict.nav.benefits}
          </a>
          <a className="hover:text-white" href="#highlights">
            {dict.nav.highlights}
          </a>
          <a className="hover:text-white" href="#testimonials">
            {dict.nav.testimonials}
          </a>
          <a className="hover:text-white" href="#objections">
            {dict.nav.objections}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher locale={locale} />
          <div className="hidden sm:block">
            <WhatsAppButton
              locale={locale}
              dict={dict}
              variant="compact"
              label={dict.nav.cta}
              eventLabel="header"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
