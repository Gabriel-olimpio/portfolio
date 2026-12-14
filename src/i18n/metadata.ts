import type { Metadata } from "next";
import { perfis } from "@/content/perfil";
import { textos } from "./dictionary";
import type { Locale } from "./locales";

export function metadadosDoLayout(idioma: Locale): Metadata {
  const perfil = perfis[idioma];
  const texto = textos[idioma];
  return {
    title: {
      default: perfil.nome + " · " + texto.metadata.portfolio,
      template: "%s · " + perfil.nome,
    },
    description: texto.metadata.descricao,
  };
}

export function metadadosDaPagina(
  idioma: Locale,
  chave: "sobre" | "experiencia" | "hobbies" | "projetos" | "projeto",
): Metadata {
  return { title: textos[idioma].metadata[chave] };
}
