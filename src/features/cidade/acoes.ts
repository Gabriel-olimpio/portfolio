export type Lugar = "orla" | "laboratorio";
export type AcaoCidade =
  | "laboratorio"
  | "snow"
  | "formacao"
  | "contato"
  | "computador"
  | "sair";
export interface Ponto {
  x: number;
  y: number;
}
export interface Destino extends Ponto {
  acao: AcaoCidade;
}
export const destinos: Record<Lugar, Destino[]> = {
  orla: [
    { acao: "laboratorio", x: 23, y: 63 },
    { acao: "formacao", x: 51, y: 61 },
    { acao: "contato", x: 78, y: 63 },
    { acao: "snow", x: 24, y: 84 },
  ],
  laboratorio: [
    { acao: "computador", x: 49, y: 64 },
    { acao: "sair", x: 49, y: 87 },
  ],
};
export function pontoLivre(lugar: Lugar, { x, y }: Ponto): Ponto {
  const limite = (v: number, min: number, max: number) =>
    Math.max(min, Math.min(max, v));
  if (lugar === "laboratorio")
    return { x: limite(x, 16, 84), y: limite(y, 62, 89) };
  const lateral = limite(x, 21, 81);
  const limiteNorte = Math.min(
    72,
    ...destinos.orla
      .slice(0, 3)
      .map((porta) => porta.y + Math.abs(lateral - porta.x) * 0.8),
  );
  return { x: lateral, y: limite(y, limiteNorte, 91) };
}
