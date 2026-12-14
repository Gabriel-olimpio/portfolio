import type { Metadata } from "next";
import { perfis, redes } from "@/content/perfil";
import { textos } from "@/i18n/dictionary";
import { obterIdioma } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await obterIdioma();
  return { title: textos[idioma].metadata.sobre };
}

export default async function Sobre() {
  const idioma = await obterIdioma();
  const perfil = perfis[idioma];
  const texto = textos[idioma];

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">{texto.sobre.eyebrow}</p>
        <h1>{texto.sobre.titulo}</h1>
      </header>

      {perfil.bio.map((paragrafo) => (
        <p key={paragrafo}>{paragrafo}</p>
      ))}

      <section>
        <h2>{texto.sobre.formacao}</h2>
        <ul className="lista">
          {perfil.formacao.map((item) => (
            <li key={item.curso}>
              <div className="item-titulo">
                <h3>{item.curso}</h3>
                <span>{item.situacao}</span>
              </div>
              <p>{item.instituicao}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{texto.sobre.contato}</h2>
        <p>{texto.sobre.contatoTexto}</p>
        <ul className="redes" aria-label={texto.redesContato}>
          <li>
            <a href={"mailto:" + perfil.email}>{perfil.email}</a>
          </li>
          {redes.map((rede) => (
            <li key={rede.rotulo}>
              <a href={rede.href}>{rede.rotulo}</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
