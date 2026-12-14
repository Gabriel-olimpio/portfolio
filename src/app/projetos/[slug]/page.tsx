import { notFound } from "next/navigation";
import { perfil } from "@/content/perfil";
import { buscarProjeto, projetos } from "@/content/projetos";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projetos.map((projeto) => ({ slug: projeto.slug }));
}

export async function generateMetadata({ params }: Props) {
  const projeto = buscarProjeto((await params).slug);
  return { title: projeto?.titulo ?? "Projeto" };
}

export default async function Pagina({ params }: Props) {
  const projeto = buscarProjeto((await params).slug);
  if (!projeto) notFound();

  return (
    <main id="conteudo" className="wrap">
      <a className="voltar" href="/projetos">
        ← Projetos
      </a>

      <article className="artigo">
        <header className="cabecalho-pagina">
          <p className="eyebrow">{projeto.area}</p>
          <h1>{projeto.titulo}</h1>
          <p className="projeto-meta">{projeto.tecnologias.join(", ")}</p>
        </header>

        <p className="lead">{projeto.problema}</p>

        <h2>Minha contribuição</h2>
        <p>{projeto.contribuicao}</p>

        {projeto.imagem && (
          <figure>
            <img src={projeto.imagem} alt={projeto.legenda ?? ""} />
            {projeto.legenda && <figcaption>{projeto.legenda}</figcaption>}
          </figure>
        )}

        <h2>Decisão técnica</h2>
        <p>{projeto.decisao}</p>

        <p className="mais">
          {projeto.repositorio ? (
            <a href={projeto.repositorio}>Ver o código no GitHub</a>
          ) : (
            <a href={"mailto:" + perfil.email}>Falar comigo</a>
          )}
        </p>
      </article>
    </main>
  );
}
