import { Pastas } from "@/features/gabrielos/Pastas";
import { CidadeCliente } from "@/features/cidade/CidadeCliente";
export default function Inicio() {
  return (
    <main id="conteudo" className="wrap">
      <section className="intro">
        <div>
          <p className="eyebrow">
            <i className="signal" />
            Portfólio interativo
          </p>
          <h1>Baía Neon</h1>
          <p>
            Sou Gabriel André, estudante de Engenharia da Computação. Desenvolvo
            aplicações web e APIs.
          </p>
        </div>
        <div className="intro-actions">
          <a className="primary" href="/projetos">
            Ver projetos <span aria-hidden="true">→</span>
          </a>
          <a className="secondary" href="/resumo">
            Sobre mim
          </a>
        </div>
      </section>
      <CidadeCliente />
      <section className="featured">
        <div className="section-head">
          <h2>Projetos em destaque</h2>
          <a href="/projetos">Abrir GabrielOS →</a>
        </div>
        <Pastas inicio />
      </section>
    </main>
  );
}
