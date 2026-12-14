import { metadadosDaPagina } from "@/i18n/metadata";
import { Experiencia } from "@/views/Experiencia";

export const metadata = metadadosDaPagina("en", "experiencia");

export default function Page() {
  return <Experiencia idioma="en" />;
}
