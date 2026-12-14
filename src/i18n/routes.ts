import type { Locale } from "./locales";

export const BASE_POR_IDIOMA: Record<Locale, string> = {
  en: "",
  "pt-BR": "/pt-br",
};

export function comBase(base: string, rota: string): string {
  if (!base) return rota;
  return rota === "/" ? base : base + rota;
}
