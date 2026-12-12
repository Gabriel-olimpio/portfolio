import { LinkDoLaboratorio } from "@/features/gabrielos/LinkDoLaboratorio";
import { destaques } from "@/content/projetos";
export function Pastas({
  inicio = false,
  laboratorio = false,
}: {
  inicio?: boolean;
  laboratorio?: boolean;
}) {
  const Tag = inicio ? "h3" : "h2";
  return (
    <div className="folders">
      {destaques.map((p) => (
        <LinkDoLaboratorio
          laboratorio={laboratorio}
          key={p.slug}
          id={inicio ? undefined : p.slug}
          className="folder"
          href={"/projetos/" + p.slug}
        >
          <img
            width="120"
            height="120"
            alt=""
            src={"/projetos/" + p.capa + ".webp"}
          />
          <div>
            <small>{p.area}</small>
            <Tag>{p.titulo}</Tag>
            <p>{p.tecnologias.slice(0, 2).join(" · ")}</p>
          </div>
          <span aria-hidden="true" className="folder-arrow">
            ↗
          </span>
        </LinkDoLaboratorio>
      ))}
    </div>
  );
}
