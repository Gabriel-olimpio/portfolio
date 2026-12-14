import { notFound } from "next/navigation";
import { perfis } from "@/content/perfil";
import { buscarProjeto } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { BASE_POR_IDIOMA, comBase } from "@/i18n/routes";

export function Projeto({ idioma, slug }: { idioma: Locale; slug: string }) {
  const projeto = buscarProjeto(idioma, slug);
  if (!projeto) notFound();
  const perfil = perfis[idioma];
  const texto = textos[idioma];
  const base = BASE_POR_IDIOMA[idioma];

  return (
    <main id="conteudo" className="wrap">
      <a className="voltar" href={comBase(base, "/projetos")}>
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
