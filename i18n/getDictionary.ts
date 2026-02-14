import type { Locale } from "@/i18n/locales";
import { ptBR } from "@/i18n/dictionaries/pt-BR";
import { en } from "@/i18n/dictionaries/en";

export async function getDictionary(locale: Locale) {
  switch (locale) {
    case "pt-BR":
      return ptBR;
    case "en":
      return en;
    default:
      return ptBR;
  }
}
