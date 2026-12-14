import type { Metadata } from "next";
import { buscarProjeto, obterProjetos } from "@/content/projetos";
import { textos } from "@/i18n/dictionary";
import { Projeto } from "@/views/Projeto";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return obterProjetos("en").map((projeto) => ({ slug: projeto.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projeto = buscarProjeto("en", (await params).slug);
  return { title: projeto?.titulo ?? textos.en.metadata.projeto };
}

export default async function Page({ params }: Props) {
  return <Projeto idioma="en" slug={(await params).slug} />;
}
