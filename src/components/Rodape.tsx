import { perfil, redes } from "@/content/perfil";

export function Rodape() {
  return (
    <footer className="wrap rodape">
      <p>
        © {new Date().getFullYear()} {perfil.nome} · {perfil.cidade}
      </p>
      <p className="rodape-links">
        {redes.map((rede) => (
          <a key={rede.rotulo} href={rede.href}>
            {rede.rotulo}
          </a>
        ))}
        <a href={"mailto:" + perfil.email}>Email</a>
      </p>
    </footer>
  );
}
