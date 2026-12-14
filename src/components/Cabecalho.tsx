"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/locales";
import type { Textos } from "@/i18n/dictionary";
import { Marca } from "./Marca";
import { SeletorDeIdioma } from "./SeletorDeIdioma";

export function Cabecalho({
  locale,
  textos,
}: {
  locale: Locale;
  textos: Textos;
}) {
  const path = usePathname();
  const links = [
    ["/", textos.nav.inicio],
    ["/sobre", textos.nav.sobre],
    ["/experiencia", textos.nav.experiencia],
    ["/hobbies", textos.nav.hobbies],
    ["/projetos", textos.nav.projetos],
  ];

  return (
    <header className="topo">
      <div className="wrap topo-interno">
        <Marca rotulo={textos.marcaInicio} />
        <div className="topo-acoes">
          <nav aria-label={textos.navegacaoPrincipal}>
            {links.map(([href, label]) => (
              <a
                key={href}
                href={href}
                aria-current={
                  (href === "/" ? path === href : path.startsWith(href))
                    ? "page"
                    : undefined
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <SeletorDeIdioma
            locale={locale}
            rotulo={textos.idioma}
            rotuloEn={textos.idiomaEn}
            rotuloPt={textos.idiomaPt}
          />
        </div>
      </div>
    </header>
  );
}
