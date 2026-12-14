import { ListaDeProjetos } from "@/components/ListaDeProjetos";
import { perfil, redes } from "@/content/perfil";
import { destaques } from "@/content/projetos";

export default function Inicio() {
  return (
    <main id="conteudo" className="wrap">
      <section className="hero">
        <p className="eyebrow">{perfil.cidade}</p>
        <h1>{perfil.nome}</h1>
        <p className="lead">{perfil.apresentacao}</p>
        <p>{perfil.bio[1]}</p>
        <ul className="redes" aria-label="Redes e contato">
          {redes.map((rede) => (
            <li key={rede.rotulo}>
              <a href={rede.href}>{rede.rotulo}</a>
            </li>
          ))}
          <li>
            <a href={"mailto:" + perfil.email}>Email</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>Estudando agora</h2>
        <p>{perfil.estudando}</p>
        <p className="muted">
          Também estudo japonês para acompanhar conversas, assistir a animes e
          ler mangás.
        </p>
      </section>

      <section>
        <h2>Projetos selecionados</h2>
        <ListaDeProjetos itens={destaques} />
        <p className="mais">
          <a href="/projetos">Ver todos os projetos</a>
        </p>
      </section>

      <section>
        <h2>Experiência</h2>
        {perfil.experiencia.map((exp) => (
          <p key={exp.organizacao + exp.projeto}>
            <strong>{exp.organizacao}</strong> · {exp.projeto}.{" "}
            <a href="/experiencia">Ler mais</a>
          </p>
        ))}
      </section>
    </main>
  );
}
