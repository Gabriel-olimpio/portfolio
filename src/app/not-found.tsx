export default function NotFound() {
  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">404</p>
        <h1>Página não encontrada</h1>
      </header>
      <p>O endereço pode ter mudado ou nunca existiu.</p>
      <p className="mais">
        <a href="/">Voltar para o início</a>
      </p>
    </main>
  );
}
