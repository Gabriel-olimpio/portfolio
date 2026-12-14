import { textos } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { BASE_POR_IDIOMA } from "@/i18n/routes";

export function NaoEncontrado({ idioma }: { idioma: Locale }) {
  const texto = textos[idioma].naoEncontrado;
  const base = BASE_POR_IDIOMA[idioma];

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">404</p>
        <h1>{texto.titulo}</h1>
      </header>
      <p>{texto.texto}</p>
      <p className="mais">
        <a href={base || "/"}>{texto.voltarInicio}</a>
      </p>
    </main>
  );
}
