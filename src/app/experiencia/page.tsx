import { perfil } from "@/content/perfil";

export const metadata = { title: "Experiência" };

export default function Experiencia() {
  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">Experiência</p>
        <h1>Onde trabalhei</h1>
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
        <h2>Habilidades</h2>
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
