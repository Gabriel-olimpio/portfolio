import { perfis } from "@/content/perfil";
import { textos } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export function Experiencia({ idioma }: { idioma: Locale }) {
  const perfil = perfis[idioma];
  const texto = textos[idioma];

  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">{texto.experiencia.eyebrow}</p>
        <h1>{texto.experiencia.titulo}</h1>
      </header>

      <ul className="lista">
        {perfil.experiencia.map((exp) => (
          <li key={exp.organizacao + exp.projeto}>
            <div className="item-titulo">
              <h2>{exp.papel}</h2>
              <span>{exp.organizacao}</span>
            </div>
            <p className="projeto-meta">{exp.projeto}</p>
            <p>{exp.descricao}</p>
            <p className="tecnologias">{exp.tecnologias.join(", ")}</p>
          </li>
        ))}
      </ul>

      <section>
        <h2>{texto.experiencia.habilidades}</h2>
        <div className="grupos">
          {perfil.habilidades.map((grupo) => (
            <div key={grupo.titulo}>
              <h3>{grupo.titulo}</h3>
              <p>{grupo.itens.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
