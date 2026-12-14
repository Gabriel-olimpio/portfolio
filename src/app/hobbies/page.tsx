import { perfil } from "@/content/perfil";

export const metadata = { title: "Hobbies" };

export default function Hobbies() {
  return (
    <main id="conteudo" className="wrap">
      <header className="cabecalho-pagina">
        <p className="eyebrow">Hobbies</p>
        <h1>Fora do trabalho</h1>
      </header>

      <p>
        Nem tudo gira em torno de código. Estas são as coisas que ocupam o resto
        do meu tempo.
      </p>

      <ul className="lista">
        {perfil.hobbies.map((hobby) => (
          <li key={hobby.titulo}>
            <h2>{hobby.titulo}</h2>
            <p>{hobby.texto}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
