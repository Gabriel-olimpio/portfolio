import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import "./globals.css";
import "@/features/gabrielos/projetos.css";

export const metadata: Metadata = {
  title: {
    default: "Baía Neon · Gabriel André",
    template: "%s · Gabriel André",
  },
  description:
    "Explore o portfólio em pixel art de Gabriel André, estudante de Engenharia da Computação em São Luís.",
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
