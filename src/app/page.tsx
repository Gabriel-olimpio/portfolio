import {Pastas} from '@/features/gabrielos/Pastas';
import {OrlaEstatica} from '@/features/cidade/OrlaEstatica';
export default function Inicio(){
 return <main id="conteudo" className="wrap"><section className="intro"><div><p className="eyebrow"><i className="signal"/>Portfólio interativo</p><h1>Baía Neon</h1><p>Sou Gabriel André. Explore minha orla e conheça o que estou construindo.</p></div><div className="intro-actions"><a className="primary" href="/projetos">Ver projetos <span aria-hidden="true">→</span></a><a className="secondary" href="/resumo">Sobre mim</a></div></section><OrlaEstatica/><section className="featured"><div className="section-head"><h2>Projetos em destaque</h2><a href="/projetos">Abrir GabrielOS →</a></div><Pastas inicio/></section></main>
}
