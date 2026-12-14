import { metadadosDaPagina } from "@/i18n/metadata";
import { Projetos } from "@/views/Projetos";

export const metadata = metadadosDaPagina("en", "projetos");

export default function Page() {
  return <Projetos idioma="en" />;
}
