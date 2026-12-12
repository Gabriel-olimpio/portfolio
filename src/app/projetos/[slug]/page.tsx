import { LinkDoLaboratorio } from "@/features/gabrielos/LinkDoLaboratorio";
import { notFound } from "next/navigation";
import { buscarProjeto } from "@/content/projetos";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ origem?: string | string[] }>;
};
export async function generateMetadata({ params }: Props) {
  const p = buscarProjeto((await params).slug);
  return { title: p?.titulo ?? "Projeto" };
}
export default async function Pagina({ params, searchParams }: Props) {
  const p = buscarProjeto((await params).slug);
  if (!p) notFound();
  const laboratorio = (await searchParams).origem === "laboratorio";
  return (
    <main id="conteudo" className="wrap reading">
      <LinkDoLaboratorio
        laboratorio={laboratorio}
        href={"/projetos#" + p.slug}
        className="back"
        aria-label="Voltar à pasta"
      >
        ← GabrielOS / Projetos
      </LinkDoLaboratorio>
      <article className="article-body">
        <p className="eyebrow">{p.area}</p>
        <h1 className="project-title">{p.titulo}</h1>
        <div className="tags">
          {p.tecnologias.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <p className="problem">{p.problema}</p>
        <h2>Minha contribuição</h2>
        <p>{p.contribuicao}</p>
        {p.imagem && (
          <figure>
            <img src={p.imagem} alt={p.legenda} />
            <figcaption>{p.legenda}</figcaption>
          </figure>
        )}
        <h2>Decisão técnica</h2>
        <p>{p.decisao}</p>
        <div className="intro-actions">
          {p.repositorio && (
            <a className="secondary" href={p.repositorio}>
              Código no GitHub ↗
            </a>
          )}
          <a className="primary" href="/resumo#contato">
            Falar com Gabriel →
          </a>
        </div>
      </article>
    </main>
  );
}
