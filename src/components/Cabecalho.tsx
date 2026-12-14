"use client";

import { usePathname } from "next/navigation";
import { Marca } from "./Marca";

const links = [
  ["/", "Início"],
  ["/sobre", "Sobre"],
  ["/experiencia", "Experiência"],
  ["/hobbies", "Hobbies"],
  ["/projetos", "Projetos"],
];

export function Cabecalho() {
  const path = usePathname();
  return (
    <header className="topo">
      <div className="wrap topo-interno">
        <Marca />
        <nav aria-label="Navegação principal">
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
      </div>
    </header>
  );
}
