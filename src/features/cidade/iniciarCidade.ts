import * as Phaser from "phaser";
import {
  destinos,
  pontoLivre,
  type Ponto,
  type AcaoCidade,
  type Lugar,
} from "./acoes";

const WIDTH = 960,
  HEIGHT = 540;
export interface ControlesCidade {
  ir(acao: AcaoCidade): void;
  mudar(lugar: Lugar): void;
  pausar(pausado: boolean): void;
  encerrar(): void;
}

export function iniciarCidade(
  host: HTMLElement,
  aoInteragir: (acao: AcaoCidade) => void,
  aoPreparar: () => void,
  aoFalhar: () => void,
): ControlesCidade {
  let lugar: Lugar = "orla",
    ponto: Ponto = { x: 51, y: 85 };
  let alvo: (Ponto & { acao?: AcaoCidade }) | null = null;
  let personagem: Phaser.GameObjects.Sprite | undefined;
  let pausado = false,
    encerrado = false,
    orientacao = 0,
    passo = 0;
  const held = new Set<string>();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palco = host.parentElement!;
  const direcoes: Record<string, [number, number]> = {
    w: [0, -1],
    arrowup: [0, -1],
    a: [-1, 0],
    arrowleft: [-1, 0],
    s: [0, 1],
    arrowdown: [0, 1],
    d: [1, 0],
    arrowright: [1, 0],
  };

  function mostrar(frame: number) {
    personagem
      ?.setPosition((ponto.x * WIDTH) / 100, (ponto.y * HEIGHT) / 100)
      .setFrame(frame);
  }
  function parar() {
    alvo = null;
    held.clear();
    passo = 0;
    mostrar(orientacao);
  }
  function ir(acao: AcaoCidade) {
    const destino = destinos[lugar].find((d) => d.acao === acao);
    if (!destino || pausado) return;
    parar();
    alvo = destino;
    if (motion.matches) {
      ponto = { ...destino };
      parar();
      aoInteragir(acao);
    }
  }
  function tecla(event: KeyboardEvent) {
    if (
      pausado ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      document.activeElement !== palco
    )
      return;
    const key = event.key.toLowerCase();
    if (direcoes[key]) {
      event.preventDefault();
      held.add(key);
      alvo = null;
    }
    if ((key === "enter" || key === " ") && !event.repeat) {
      event.preventDefault();
      const proximo = destinos[lugar].find(
        (d) => Math.hypot(d.x - ponto.x, (d.y - ponto.y) * 0.5625) < 7,
      );
      if (proximo) ir(proximo.acao);
    }
  }
  function despressionar(event: KeyboardEvent) {
    held.delete(event.key.toLowerCase());
  }
  function atualizar(delta: number) {
    if (!personagem || pausado || encerrado) return;
    let dx = 0,
      dy = 0;
    for (const key of held) {
      dx += direcoes[key][0];
      dy += direcoes[key][1];
    }
    const velocidade = Math.min(delta, 150) * 0.033;
    if (alvo) {
      dx = alvo.x - ponto.x;
      dy = (alvo.y - ponto.y) * 0.5625;
      if (Math.hypot(dx, dy) <= velocidade + 0.04) {
        const chegada = alvo;
        ponto = { x: chegada.x, y: chegada.y };
        parar();
        if (chegada.acao) aoInteragir(chegada.acao);
        return;
      }
    }
    const norma = Math.hypot(dx, dy);
    if (!norma) {
      mostrar(orientacao);
      return;
    }
    orientacao =
      Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : dy < 0 ? 3 : 0;
    ponto = pontoLivre(lugar, {
      x: ponto.x + (dx / norma) * velocidade,
      y: ponto.y + ((dy / norma) * velocidade) / 0.5625,
    });
    passo += Math.min(delta, 50);
    const fase = motion.matches ? 0 : [0, 1, 0, 2][Math.floor(passo / 115) % 4];
    mostrar(orientacao + fase * 4);
  }
  class Cena extends Phaser.Scene {
    preload() {
      this.load.once("loaderror", falhou);
      this.load.spritesheet("gabriel", "/cidade/passos.png", {
        frameWidth: 64,
        frameHeight: 112,
      });
    }
    create() {
      if (encerrado || !this.textures.exists("gabriel")) return;
      personagem = this.add
        .sprite(0, 0, "gabriel")
        .setOrigin(0.5, 1)
        .setDisplaySize(47, 83);
      mostrar(0);
      aoPreparar();
      this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
        if (pausado) return;
        palco.focus({ preventScroll: true });
        parar();
        alvo = pontoLivre(lugar, {
          x: (pointer.x / WIDTH) * 100,
          y: (pointer.y / HEIGHT) * 100,
        });
        if (motion.matches) {
          ponto = alvo;
          parar();
        }
      });
    }
    update(_tempo: number, delta: number) {
      atualizar(delta);
    }
  }
  function falhou() {
    if (!encerrado) {
      parar();
      aoFalhar();
    }
  }
  const jogo = new Phaser.Game({
    type: Phaser.CANVAS,
    parent: host,
    width: WIDTH,
    height: HEIGHT,
    transparent: true,
    pixelArt: true,
    banner: false,
    audio: { noAudio: true },
    input: { keyboard: false },
    scale: { mode: Phaser.Scale.NONE },
    scene: Cena,
  });
  jogo.canvas.addEventListener("contextlost", falhou);
  palco.addEventListener("keydown", tecla);
  palco.addEventListener("blur", parar);
  window.addEventListener("keyup", despressionar);
  window.addEventListener("blur", parar);
  return {
    ir,
    mudar(novo) {
      lugar = novo;
      ponto = novo === "orla" ? { x: 23, y: 65 } : { x: 49, y: 83 };
      orientacao = novo === "orla" ? 0 : 3;
      parar();
    },
    pausar(valor) {
      pausado = valor;
      parar();
    },
    encerrar() {
      encerrado = true;
      window.removeEventListener("keyup", despressionar);
      window.removeEventListener("blur", parar);
      palco.removeEventListener("keydown", tecla);
      palco.removeEventListener("blur", parar);
      jogo.canvas.removeEventListener("contextlost", falhou);
      jogo.destroy(true);
    },
  };
}
