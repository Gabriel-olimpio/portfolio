import { metadadosDaPagina } from "@/i18n/metadata";
import { Sobre } from "@/views/Sobre";

export const metadata = metadadosDaPagina("en", "sobre");

export default function Page() {
  return <Sobre idioma="en" />;
}
