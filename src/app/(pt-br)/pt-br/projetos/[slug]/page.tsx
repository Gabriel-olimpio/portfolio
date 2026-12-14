import type { Metadata } from "next";
import { buscarProjeto, obterProjetos } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import { Projeto } from "@/views/Projeto";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return obterProjetos("pt-BR").map((projeto) => ({ slug: projeto.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projeto = buscarProjeto("pt-BR", (await params).slug);
  return { title: projeto?.titulo ?? textos["pt-BR"].metadata.projeto };
}

export default async function Page({ params }: Props) {
  return <Projeto idioma="pt-BR" slug={(await params).slug} />;
}
