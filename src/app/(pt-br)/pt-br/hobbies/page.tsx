import { metadadosDaPagina } from "@/i18n/metadata";
import { Hobbies } from "@/views/Hobbies";

export const metadata = metadadosDaPagina("pt-BR", "hobbies");

export default function Page() {
  return <Hobbies idioma="pt-BR" />;
}
