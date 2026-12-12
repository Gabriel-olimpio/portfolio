import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  laboratorio?: boolean;
  saida?: boolean;
};

export function LinkDoLaboratorio({
  href,
  laboratorio,
  saida,
  children,
  ...props
}: Props) {
  if (!laboratorio)
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  if (saida)
    return (
      <a href="/#computador" {...props}>
        ← Voltar ao laboratório
      </a>
    );
  const [pasta, ancora] = href.split("#");
  return (
    <a
      {...props}
      href={pasta + "?origem=laboratorio" + (ancora ? "#" + ancora : "")}
    >
      {children}
    </a>
  );
}
