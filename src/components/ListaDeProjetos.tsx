import type { Projeto } from "@/content/projetos";
import { comBase } from "@/i18n/routes";

export function ListaDeProjetos({
  itens,
  base,
  comResumo = false,
}: {
  itens: readonly Projeto[];
  base: string;
  comResumo?: boolean;
}) {
  return (
    <div className="lista-de-projetos">
      {itens.map((projeto) => (
        <article className="projeto" key={projeto.slug}>
          <h3>
            <a href={comBase(base, "/projetos/" + projeto.slug)}>
              {projeto.titulo}
            </a>
          </h3>
          <p className="projeto-meta">
            {projeto.area} · {projeto.tecnologias.join(", ")}
          </p>
          {comResumo && <p className="projeto-resumo">{projeto.problema}</p>}
        </article>
      ))}
    </div>
  );
}
