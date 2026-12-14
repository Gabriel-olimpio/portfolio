import { ListaDeProjetos } from "@/components/ListaDeProjetos";
import { projetos } from "@/content/projetos";

export const metadata = { title: "Projetos" };

export default function Projetos() {
  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">Projetos</p>
        <h1>O que eu já construí</h1>
      </header>

      <p>
        Uma seleção de trabalhos acadêmicos e pessoais. Cada projeto tem uma
        página com o problema, a minha contribuição e a decisão técnica por trás.
      </p>

      <ListaDeProjetos itens={projetos} comResumo />
    </main>
  );
}
