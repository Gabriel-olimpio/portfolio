import { metadadosDaPagina } from "@/i18n/metadata";
import { Experiencia } from "@/views/Experiencia";

export const metadata = metadadosDaPagina("pt-BR", "experiencia");

export default function Page() {
  return <Experiencia idioma="pt-BR" />;
}
