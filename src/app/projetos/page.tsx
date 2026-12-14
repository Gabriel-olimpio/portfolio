import type { Metadata } from "next";
import { ListaDeProjetos } from "@/components/ListaDeProjetos";
import { obterProjetos } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import { obterIdioma } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await obterIdioma();
  return { title: textos[idioma].metadata.projetos };
}

export default async function Projetos() {
  const idioma = await obterIdioma();
  const texto = textos[idioma];

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">{texto.projetos.eyebrow}</p>
        <h1>{texto.projetos.titulo}</h1>
      </header>

      <p>{texto.projetos.intro}</p>

      <ListaDeProjetos itens={obterProjetos(idioma)} comResumo />
    </main>
  );
}
