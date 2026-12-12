"use client";
import { usePathname } from "next/navigation";
import { Marca } from "./Marca";
const links = [
  ["/", "Mundo"],
  ["/projetos", "Projetos"],
  ["/resumo", "Sobre"],
];
export function Cabecalho() {
  const path = usePathname();
  return (
    <header className="topbar">
      <div className="wrap nav-inner">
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
        <a href="/resumo#contato" className="contact-nav">
          Contato <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
