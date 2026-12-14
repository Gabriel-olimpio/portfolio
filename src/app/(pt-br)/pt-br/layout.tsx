import type { ReactNode } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { perfis } from "@/content/perfil";
import { textos } from "@/i18n/dictionary";
import { metadadosDoLayout } from "@/i18n/metadata";
import { scriptDePreferencia } from "@/i18n/preferencia";
import "../../globals.css";

const idioma = "pt-BR" as const;

export const metadata = metadadosDoLayout(idioma);

export default function RootLayout({ children }: { children: ReactNode }) {
  const texto = textos[idioma];
  return (
    <html lang="pt-BR">
      <body>
        <script dangerouslySetInnerHTML={{ __html: scriptDePreferencia }} />
        <a className="skip" href="#conteudo">
          {texto.pulo}
        </a>
        <Cabecalho locale={idioma} textos={texto} />
        {children}
        <Rodape perfil={perfis[idioma]} textos={texto} />
      </body>
    </html>
  );
}
