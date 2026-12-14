export const LOCALES = ["en", "pt-BR"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "portfolio_locale";

export function isLocale(valor: string | undefined): valor is Locale {
  return LOCALES.includes(valor as Locale);
}
