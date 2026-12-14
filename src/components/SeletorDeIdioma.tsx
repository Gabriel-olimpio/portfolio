"use client";

import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/i18n/locales";

export function SeletorDeIdioma({
  locale,
  rotulo,
  rotuloEn,
  rotuloPt,
}: {
  locale: Locale;
  rotulo: string;
  rotuloEn: string;
  rotuloPt: string;
}) {
  const router = useRouter();

  function escolher(proximo: Locale) {
    if (proximo === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${proximo}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = proximo;
    router.refresh();
  }

  return (
    <div className="idioma" role="group" aria-label={rotulo}>
      <button
        type="button"
        aria-label={rotuloEn}
        aria-pressed={locale === "en"}
        onClick={() => escolher("en")}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        aria-label={rotuloPt}
        aria-pressed={locale === "pt-BR"}
        onClick={() => escolher("pt-BR")}
      >
        PT
      </button>
    </div>
  );
}
