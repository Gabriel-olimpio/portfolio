"use client";

import { usePathname } from "next/navigation";
import { BASE_POR_IDIOMA, comBase } from "@/i18n/routes";
import type { Locale } from "@/i18n/locales";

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
  const path = usePathname() || "/";
  const base = BASE_POR_IDIOMA[locale];
  const semBase =
    base && (path === base || path.startsWith(base + "/"))
      ? path.slice(base.length) || "/"
      : path;

  function hrefPara(alvo: Locale) {
    const alvoBase = BASE_POR_IDIOMA[alvo];
    if (semBase === "/") return alvoBase || "/";
    return comBase(alvoBase, semBase);
  }

  function lembrar(alvo: Locale) {
    try {
      localStorage.setItem("portfolio_locale", alvo);
    } catch {
      /* localStorage indisponível */
    }
  }

  return (
    <div className="idioma" role="group" aria-label={rotulo}>
      <a
        href={hrefPara("en")}
        aria-label={rotuloEn}
        aria-current={locale === "en" ? "page" : undefined}
        onClick={() => lembrar("en")}
      >
        EN
      </a>
      <span aria-hidden="true">/</span>
      <a
        href={hrefPara("pt-BR")}
        aria-label={rotuloPt}
        aria-current={locale === "pt-BR" ? "page" : undefined}
        onClick={() => lembrar("pt-BR")}
      >
        PT
      </a>
    </div>
  );
}
