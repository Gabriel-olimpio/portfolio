import { perfil, redes } from "@/content/perfil";

export const metadata = { title: "Sobre" };

export default function Sobre() {
  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">Sobre</p>
        <h1>Quem eu sou</h1>
      </header>

      {perfil.bio.map((paragrafo) => (
        <p key={paragrafo}>{paragrafo}</p>
      ))}

      <section>
        <h2>Formação</h2>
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
        <h2>Contato</h2>
        <p>
          Para conversar sobre projetos e oportunidades, me encontre por aqui.
        </p>
        <ul className="redes" aria-label="Redes e contato">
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
