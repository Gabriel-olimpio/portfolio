import { textos } from "@/i18n/dictionary";
import { obterIdioma } from "@/i18n/server";

export default async function NotFound() {
  const idioma = await obterIdioma();
  const texto = textos[idioma].naoEncontrado;

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">404</p>
        <h1>{texto.titulo}</h1>
      </header>
      <p>{texto.texto}</p>
      <p className="mais">
        <a href="/">{texto.voltarInicio}</a>
      </p>
    </main>
  );
}
