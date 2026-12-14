import type { Metadata } from "next";
import { perfis } from "@/content/perfil";
import { textos } from "@/i18n/dictionary";
import { obterIdioma } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await obterIdioma();
  return { title: textos[idioma].metadata.hobbies };
}

export default async function Hobbies() {
  const idioma = await obterIdioma();
  const perfil = perfis[idioma];
  const texto = textos[idioma];

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">{texto.hobbies.eyebrow}</p>
        <h1>{texto.hobbies.titulo}</h1>
      </header>

      <p>{texto.hobbies.intro}</p>

      <ul className="lista">
        {perfil.hobbies.map((hobby) => (
          <li key={hobby.titulo}>
            <h2>{hobby.titulo}</h2>
            <p>{hobby.texto}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
