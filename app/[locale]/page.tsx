import { notFound } from "next/navigation";

import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale, LOCALES } from "@/i18n/locales";
import { LandingPage } from "@/components/landing/LandingPage";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return <LandingPage locale={locale} dict={dict} />;
}
