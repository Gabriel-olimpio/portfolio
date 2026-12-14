export function Marca({ rotulo, href }: { rotulo: string; href: string }) {
  return (
    <a className="marca" href={href} aria-label={rotulo}>
      Gabriel André
    </a>
  );
}
