import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { perfil } from "@/content/perfil";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: perfil.nome + " · Portfólio",
    template: "%s · " + perfil.nome,
  },
  description:
    "Portfólio de Gabriel André, estudante de Engenharia da Computação em São Luís. Projetos, experiência e estudos.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Cabecalho />
        {children}
        <Rodape />
      </body>
    </html>
  );
}
