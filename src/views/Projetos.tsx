import { ListaDeProjetos } from "@/components/ListaDeProjetos";
import { obterProjetos } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { BASE_POR_IDIOMA } from "@/i18n/routes";

export function Projetos({ idioma }: { idioma: Locale }) {
  const texto = textos[idioma];
  const base = BASE_POR_IDIOMA[idioma];

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">{texto.projetos.eyebrow}</p>
        <h1>{texto.projetos.titulo}</h1>
      </header>

      <p>{texto.projetos.intro}</p>

      <ListaDeProjetos itens={obterProjetos(idioma)} base={base} comResumo />
    </main>
  );
}
