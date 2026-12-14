import type { Perfil } from "@/content/perfil";
import { redes } from "@/content/perfil";
import type { Textos } from "@/i18n/dictionary";

export function Rodape({
  perfil,
  textos,
}: {
  perfil: Perfil;
  textos: Textos;
}) {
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
        <a href={"mailto:" + perfil.email}>{textos.email}</a>
      </p>
    </footer>
  );
}
