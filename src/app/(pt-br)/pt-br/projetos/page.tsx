import { metadadosDaPagina } from "@/i18n/metadata";
import { Projetos } from "@/views/Projetos";

export const metadata = metadadosDaPagina("pt-BR", "projetos");

export default function Page() {
  return <Projetos idioma="pt-BR" />;
}
