import { metadadosDaPagina } from "@/i18n/metadata";
import { Sobre } from "@/views/Sobre";

export const metadata = metadadosDaPagina("pt-BR", "sobre");

export default function Page() {
  return <Sobre idioma="pt-BR" />;
}
