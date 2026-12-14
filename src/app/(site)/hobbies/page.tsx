import { metadadosDaPagina } from "@/i18n/metadata";
import { Hobbies } from "@/views/Hobbies";

export const metadata = metadadosDaPagina("en", "hobbies");

export default function Page() {
  return <Hobbies idioma="en" />;
}
