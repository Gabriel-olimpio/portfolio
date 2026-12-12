"use client";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { AcaoCidade, Lugar } from "./acoes";
import type { ControlesCidade } from "./iniciarCidade";
import "./cidade.css";

export function CidadeCliente() {
  const [lugar, setLugar] = useState<Lugar>("orla");
  const [estado, setEstado] = useState<
    "carregando" | "pronto" | "indisponivel"
  >("carregando");
  const [painel, setPainel] = useState<"snow" | "controles" | null>(null);
  const [ampliado, setAmpliado] = useState(false);
  const host = useRef<HTMLDivElement>(null),
    palco = useRef<HTMLDivElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null),
    motor = useRef<ControlesCidade | null>(null);
  const lugarAtual = useRef<Lugar>("orla");
  const deveFocarComputador = useRef(false);
  const expandir = useRef<HTMLButtonElement>(null);
  const retorno = useRef<HTMLElement | null>(null);
  const agir = useCallback((acao: AcaoCidade) => {
    if (acao === "laboratorio" || acao === "sair") {
      const proximo = acao === "sair" ? "orla" : "laboratorio";
      lugarAtual.current = proximo;
      motor.current?.mudar(proximo);
      setLugar(proximo);
      palco.current?.focus({ preventScroll: true });
      return;
    }
    if (acao === "snow") {
      setPainel("snow");
      return;
    }
    window.location.assign(
      acao === "computador"
        ? "/projetos?origem=laboratorio"
        : acao === "formacao"
          ? "/resumo#formacao"
          : "/resumo#contato",
    );
  }, []);
  useEffect(() => {
    let ativo = true;
    if (window.location.hash === "#computador") {
      lugarAtual.current = "laboratorio";
      deveFocarComputador.current = true;
      setLugar("laboratorio");
    }
    import("./iniciarCidade")
      .then(({ iniciarCidade }) => {
        if (!ativo || !host.current) return;
        motor.current = iniciarCidade(
          host.current,
          agir,
          () => {
            if (ativo) {
              if (lugarAtual.current === "laboratorio")
                motor.current?.mudar("laboratorio");
              if (dialogo.current?.open) motor.current?.pausar(true);
              setEstado("pronto");
            }
          },
          () => {
            if (ativo) setEstado("indisponivel");
          },
        );
      })
      .catch(() => {
        if (ativo) setEstado("indisponivel");
      });
    return () => {
      ativo = false;
      motor.current?.encerrar();
      motor.current = null;
    };
  }, [agir]);
  useEffect(() => {
    if (lugar === "laboratorio" && deveFocarComputador.current) {
      deveFocarComputador.current = false;
      document.getElementById("computador")?.focus({ preventScroll: true });
    }
  }, [lugar]);
  useLayoutEffect(() => {
    if (!painel) return;
    motor.current?.pausar(true);
    dialogo.current?.showModal();
  }, [painel]);
  useEffect(() => {
    if (!ampliado) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function esc(e: KeyboardEvent) {
      if (dialogo.current?.open) return;
      if (e.key === "Escape") {
        setAmpliado(false);
        expandir.current?.focus({ preventScroll: true });
      }
      if (e.key === "Tab") {
        const controles = Array.from(
          palco.current?.parentElement?.querySelectorAll<HTMLElement>(
            '[tabindex="0"],button',
          ) ?? [],
        ).filter((el) => el.getClientRects().length);
        const primeiro = controles[0],
          ultimo = controles.at(-1);
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo?.focus();
        }
        if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro?.focus();
        }
      }
    }
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", esc);
    };
  }, [ampliado]);
  function selecionar(acao: AcaoCidade, elemento: HTMLElement) {
    retorno.current = elemento;
    if (motor.current && estado === "pronto") motor.current.ir(acao);
    else agir(acao);
  }
  function hotspot(
    acao: AcaoCidade,
    texto: string,
    nome: string,
    left: number,
    top: number,
  ) {
    return (
      <button
        id={acao}
        key={acao}
        className={"hotspot " + (acao === "snow" ? "pet" : "")}
        style={{ left: left + "%", top: top + "%" }}
        aria-label={nome}
        onClick={(e) => selecionar(acao, e.currentTarget)}
      >
        <span>{texto}</span>
      </button>
    );
  }
  function fechar() {
    dialogo.current?.close();
    setPainel(null);
    motor.current?.pausar(false);
    (retorno.current?.isConnected ? retorno.current : palco.current)?.focus({
      preventScroll: true,
    });
  }
  const orla = lugar === "orla";
  return (
    <section
      role={ampliado ? "dialog" : undefined}
      aria-modal={ampliado || undefined}
      aria-label="Cidade interativa"
      className={"map-shell" + (ampliado ? " expanded" : "")}
    >
      <div
        ref={palco}
        onKeyDownCapture={(e) => {
          if (
            e.target === palco.current &&
            (e.key === "Enter" || e.key === " ")
          )
            retorno.current = palco.current;
        }}
        tabIndex={0}
        aria-label={orla ? "Explorar a orla" : "Explorar o laboratório"}
        aria-describedby="instrucoes"
        className="stage"
        data-motor={estado}
      >
        <img
          className="scenery"
          src={orla ? "/cidade/orla.webp" : "/cidade/laboratorio.webp"}
          alt={
            orla
              ? "Orla da Baía Neon. O laboratório fica à esquerda e o Snow descansa no banco."
              : "Interior do laboratório com um computador sobre a bancada."
          }
        />
        <div ref={host} className="motor" aria-hidden="true" />
        {estado !== "pronto" && (
          <img
            className="player-static"
            src="/cidade/gabriel.png"
            alt="Gabriel de polo preta"
          />
        )}
        <div className="location">
          <span className="location-dot" />{" "}
          {orla ? "Praça da orla" : "Laboratório"}
        </div>
        <button
          ref={expandir}
          className="expand-map"
          aria-label={ampliado ? "Reduzir mapa" : "Ampliar mapa"}
          title={ampliado ? "Reduzir mapa" : "Ampliar mapa"}
          onClick={() => setAmpliado((v) => !v)}
        >
          <IconeAmpliar />
        </button>
        {orla ? (
          <>
            {hotspot(
              "laboratorio",
              "Laboratório",
              "Entrar no laboratório",
              23,
              55,
            )}
            {hotspot("formacao", "Formação", "Ver formação", 51, 52)}
            {hotspot("contato", "Cafeteria", "Contato na cafeteria", 79, 55)}
            {hotspot("snow", "Snow", "Ver Snow de perto", 15, 86)}
          </>
        ) : (
          <>
            {hotspot("computador", "GabrielOS", "Usar computador", 49, 42)}
            {hotspot("sair", "Orla", "Sair para a orla", 50, 90)}
          </>
        )}
      </div>
      <div className="map-bar">
        <p id="instrucoes">
          <span className="desktop-hint">
            <kbd>W</kbd>
            <kbd>A</kbd>
            <kbd>S</kbd>
            <kbd>D</kbd> <span>Mover</span>
            <i />{" "}
          </span>
          Selecione um destino para explorar
        </p>
        <button
          aria-label="Controles"
          onClick={(e) => {
            retorno.current = e.currentTarget;
            setPainel("controles");
          }}
        >
          <span className="key-icon" aria-hidden="true">
            ⌨
          </span>{" "}
          Controles
        </button>
      </div>
      <dialog
        ref={dialogo}
        aria-labelledby="dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          fechar();
        }}
        onClick={(e) => {
          if (e.target === dialogo.current) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              fechar();
          }
        }}
      >
        <div className="dialog-head">
          <p className="eyebrow">
            {painel === "snow" ? "Na orla" : "Exploração"}
          </p>
          <button onClick={fechar} aria-label="Fechar">
            ×
          </button>
        </div>
        <h2 id="dialog-title">{painel === "snow" ? "Snow" : "Controles"}</h2>
        {painel === "snow" ? (
          <>
            <img
              src="/cidade/snow.webp"
              alt="Snow, o Akita branco e loiro de Gabriel, no banco da praça."
            />
            <p>Meu Akita, Snow, tem um lugar especial nesta praça.</p>
          </>
        ) : (
          <div className="control-copy">
            <p>
              <b>WASD ou setas</b> movem Gabriel quando o mapa está em foco.
            </p>
            <p>
              <b>Clique ou toque</b> para caminhar ou escolher um destino.
            </p>
            <p>
              <b>Enter ou espaço</b> interage com o lugar mais próximo. Use Tab
              para selecionar os destinos diretamente.
            </p>
          </div>
        )}
        <div>
          <button className="primary" onClick={fechar}>
            Voltar à exploração
          </button>
        </div>
      </dialog>
    </section>
  );
}
function IconeAmpliar() {
  return <span aria-hidden="true">⛶</span>;
}
