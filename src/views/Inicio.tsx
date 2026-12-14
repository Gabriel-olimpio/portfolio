import { ListaDeProjetos } from "@/components/ListaDeProjetos";
import { perfis, redes } from "@/content/perfil";
import { obterDestaques } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { BASE_POR_IDIOMA, comBase } from "@/i18n/routes";

export function Inicio({ idioma }: { idioma: Locale }) {
  const perfil = perfis[idioma];
  const texto = textos[idioma];
  const base = BASE_POR_IDIOMA[idioma];

  return (
    <main id="conteudo" className="wrap">
      <section className="hero">
        <p className="eyebrow">{perfil.cidade}</p>
        <h1>{perfil.nome}</h1>
        <p className="lead">{perfil.apresentacao}</p>
        <p>{perfil.bio[1]}</p>
        <ul className="redes" aria-label={texto.redesContato}>
          {redes.map((rede) => (
            <li key={rede.rotulo}>
              <a href={rede.href}>{rede.rotulo}</a>
            </li>
          ))}
          <li>
            <a href={"mailto:" + perfil.email}>{texto.email}</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>{texto.inicio.estudandoAgora}</h2>
        <p>{perfil.estudando}</p>
        <p className="muted">{texto.inicio.japones}</p>
      </section>

      <section>
        <h2>{texto.inicio.projetosSelecionados}</h2>
        <ListaDeProjetos itens={obterDestaques(idioma)} base={base} />
        <p className="mais">
          <a href={comBase(base, "/projetos")}>{texto.inicio.verTodos}</a>
        </p>
      </section>

      <section>
        <h2>{texto.inicio.experiencia}</h2>
        {perfil.experiencia.map((exp) => (
          <p key={exp.organizacao + exp.projeto}>
            <strong>{exp.organizacao}</strong> · {exp.projeto}.{" "}
            <a href={comBase(base, "/experiencia")}>{texto.inicio.lerMais}</a>
          </p>
        ))}
      </section>
    </main>
  );
}
