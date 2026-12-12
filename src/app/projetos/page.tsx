import { LinkDoLaboratorio } from "@/features/gabrielos/LinkDoLaboratorio";
import { Pastas } from "@/features/gabrielos/Pastas";
import { RestaurarFoco } from "@/features/gabrielos/RestaurarFoco";
import { projetos } from "@/content/projetos";
export const metadata = { title: "GabrielOS · Projetos" };
export default async function Projetos({
  searchParams,
}: {
  searchParams: Promise<{ origem?: string | string[] }>;
}) {
  const laboratorio = (await searchParams).origem === "laboratorio";
  return (
    <main id="conteudo" className="wrap os-page">
      <LinkDoLaboratorio
        laboratorio={laboratorio}
        saida
        className="back"
        href="/"
      >
        ← Voltar à orla
      </LinkDoLaboratorio>
      <div className="os-window">
        <div className="window-bar">
          <span aria-hidden="true">▣</span> Laboratório / Computador de Gabriel
        </div>
        <div className="window-body">
          <p className="eyebrow">Área de trabalho</p>
          <h1 className="page-title">GabrielOS</h1>
          <p className="os-intro">
            Abra uma pasta para conhecer o projeto e a minha contribuição.
          </p>
          <Pastas laboratorio={laboratorio} />
          <section className="others">
            <h2>Outros projetos</h2>
            {projetos
              .filter((p) => p.grupo === "outros")
              .map((p) => (
                <LinkDoLaboratorio
                  laboratorio={laboratorio}
                  id={p.slug}
                  href={"/projetos/" + p.slug}
                  key={p.slug}
                >
                  <span className="file-symbol" aria-hidden="true">
                    ▤
                  </span>
                  <b>{p.titulo}</b>
                  <span>{p.area}</span>
                  <i aria-hidden="true">→</i>
                </LinkDoLaboratorio>
              ))}
          </section>
        </div>
      </div>
      <RestaurarFoco />
    </main>
  );
}
