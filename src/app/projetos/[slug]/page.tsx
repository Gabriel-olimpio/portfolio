import {notFound} from 'next/navigation';
import {buscarProjeto,projetos} from '@/content/projetos';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projetos.map(({slug})=>({slug}))}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){const p=buscarProjeto((await params).slug);return {title:p?.titulo??'Projeto'};}
export default async function Pagina({params}:Props){
 const p=buscarProjeto((await params).slug);if(!p)notFound();
 return <main id="conteudo" className="wrap reading"><a href={'/projetos#'+p.slug} className="back" aria-label="Voltar à pasta">← GabrielOS / Projetos</a><article className="article-body">
 <p className="eyebrow">{p.area}</p><h1 className="project-title">{p.titulo}</h1><div className="tags">{p.tecnologias.map(t=><span key={t}>{t}</span>)}</div>
 <p className="problem">{p.problema}</p><h2>Minha contribuição</h2><p>{p.contribuicao}</p>
 {p.imagem&&<figure><img src={p.imagem} alt={p.legenda}/><figcaption>{p.legenda}</figcaption></figure>}
 <h2>Decisão técnica</h2><p>{p.decisao}</p><div className="intro-actions">{p.repositorio&&<a className="secondary" href={p.repositorio}>Código no GitHub ↗</a>}<a className="primary" href="/resumo#contato">Falar com Gabriel →</a></div></article></main>
}
