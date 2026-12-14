import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { perfis } from "@/content/perfil";
import { textos } from "@/i18n/dictionary";
import { obterIdioma } from "@/i18n/server";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await obterIdioma();
  const perfil = perfis[idioma];
  const texto = textos[idioma];
  return {
    title: {
      default: perfil.nome + " · " + texto.metadata.portfolio,
      template: "%s · " + perfil.nome,
    },
    description: texto.metadata.descricao,
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const idioma = await obterIdioma();
  const texto = textos[idioma];
  return (
    <html lang={idioma}>
      <body>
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
