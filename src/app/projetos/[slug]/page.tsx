import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { perfis } from "@/content/perfil";
import { buscarProjeto, obterProjetos } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import { obterIdioma } from "@/i18n/server";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return obterProjetos("en").map((projeto) => ({ slug: projeto.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await obterIdioma();
  const projeto = buscarProjeto(idioma, (await params).slug);
  return { title: projeto?.titulo ?? textos[idioma].metadata.projeto };
}

export default async function Pagina({ params }: Props) {
  const idioma = await obterIdioma();
  const projeto = buscarProjeto(idioma, (await params).slug);
  if (!projeto) notFound();
  const perfil = perfis[idioma];
  const texto = textos[idioma];

  return (
    <main id="conteudo" className="wrap">
      <a className="voltar" href="/projetos">
        {texto.projeto.voltar}
      </a>

      <article className="artigo">
        <header className="cabecalho-pagina">
          <p className="eyebrow">{projeto.area}</p>
          <h1>{projeto.titulo}</h1>
          <p className="projeto-meta">{projeto.tecnologias.join(", ")}</p>
        </header>

        <p className="lead">{projeto.problema}</p>

        <h2>{texto.projeto.contribuicao}</h2>
        <p>{projeto.contribuicao}</p>

        {projeto.imagem && (
          <figure>
            <img src={projeto.imagem} alt={projeto.legenda ?? ""} />
            {projeto.legenda && <figcaption>{projeto.legenda}</figcaption>}
          </figure>
        )}

        <h2>{texto.projeto.decisao}</h2>
        <p>{projeto.decisao}</p>

        <p className="mais">
          {projeto.repositorio ? (
            <a href={projeto.repositorio}>{texto.projeto.verCodigo}</a>
          ) : (
            <a href={"mailto:" + perfil.email}>{texto.projeto.falarComigo}</a>
          )}
        </p>
      </article>
    </main>
  );
}
