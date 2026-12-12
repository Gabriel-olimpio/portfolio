import { perfil } from "@/content/perfil";
export const metadata = { title: "Sobre Gabriel" };
export default function Resumo() {
  return (
    <main id="conteudo" className="wrap reading">
      <a className="back" href="/">
        ← Voltar à orla
      </a>
      <header className="reading-head">
        <img
          className="portrait"
          src="/cidade/gabriel.png"
          alt="Gabriel de polo preta em pixel art"
        />
        <div>
          <p className="eyebrow">Sobre mim</p>
          <h1>Gabriel André</h1>
          <p>{perfil.apresentacao}</p>
        </div>
      </header>
      <nav aria-label="Seções do resumo" className="section-nav">
        {perfil.secoes.map((s) => (
          <a key={s.id} href={"#" + s.id}>
            {s.titulo}
          </a>
        ))}
        <a href="#contato">Contato</a>
      </nav>
      {perfil.secoes.map((s) => (
        <section className="reading-section" key={s.id} id={s.id}>
          <h2>{s.titulo}</h2>
          <p>{s.texto}</p>
        </section>
      ))}
      <section id="contato" className="reading-section">
        <h2>Contato</h2>
        <p>
          Para conversar sobre projetos e oportunidades, me encontre por aqui.
        </p>
        <div className="contact-list">
          <a href={"mailto:" + perfil.email}>{perfil.email} ↗</a>
          <a href={perfil.linkedin}>LinkedIn ↗</a>
          <a href={perfil.github}>GitHub ↗</a>
        </div>
      </section>
    </main>
  );
}
