import { perfil } from "@/content/perfil";
export function Rodape() {
  return (
    <footer className="wrap footer">
      <span>
        Gabriel André <span className="muted">/ Portfólio</span>
      </span>
      <span>
        <a href={perfil.github}>GitHub ↗</a>
        <a href={perfil.linkedin}>LinkedIn ↗</a>
      </span>
    </footer>
  );
}
