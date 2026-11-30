"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { aplicar, mudarPreferencia, TAMANHOS, usePreferencias } from "@/lib/acessibilidade";
import { calar, falar, suportaFalar, suportaOuvir, textoParaLer } from "@/lib/voz";
import { COMANDOS } from "./ComandosVoz";

const nada = () => () => {};

const ATALHOS = [
  ["Tab / Shift+Tab", "anda pelos botões e links"],
  ["Enter ou Espaço", "aperta o botão"],
  ["Ctrl+Enter", "confere a tentativa"],
  ["1 a 4, ← →", "respondem no Confira a IA"],
  ["Esc", "fecha este painel e o tour"],
];

function Interruptor({ ligado, aoMudar, children, desativado = false, descricao }) {
  const id = useId();
  return (
    <div className="a11y-linha">
      <span className="a11y-nome" id={`${id}-nome`}>
        {children}
        {descricao && <span className="a11y-desc">{descricao}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        aria-labelledby={`${id}-nome`}
        className="interruptor"
        disabled={desativado}
        onClick={() => aoMudar(!ligado)}
      >
        <span className="interruptor-bolinha" aria-hidden="true" />
      </button>
    </div>
  );
}

// Botão "Acessibilidade" no topo + painel com as opções. Também deixa as dicas dos
// botões (data-tip) disponíveis para o leitor de tela, como descrição.
export default function Acessibilidade() {
  const prefs = usePreferencias();
  const [aberto, setAberto] = useState(false);
  const [lendo, setLendo] = useState(false);
  const [aviso, setAviso] = useState(null);
  const ouve = useSyncExternalStore(nada, suportaOuvir, () => true);
  const fala = useSyncExternalStore(nada, suportaFalar, () => true);
  const botaoRef = useRef(null);
  const painelRef = useRef(null);
  const tituloId = useId();

  // aplica as preferências guardadas (o script do <head> já fez isso antes de pintar)
  useEffect(() => aplicar(prefs), [prefs]);

  // dica do botão (data-tip) vira descrição acessível. O texto visual do ::after é
  // escondido do leitor no CSS, senão ele entraria no nome do botão.
  useEffect(() => {
    const copiar = () => {
      document.querySelectorAll("[data-tip]").forEach((el) => {
        if (el.getAttribute("aria-description") !== el.dataset.tip)
          el.setAttribute("aria-description", el.dataset.tip);
      });
    };
    copiar();
    const obs = new MutationObserver(copiar);
    obs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-tip"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const pedido = (e) => e.detail?.abrir && setAberto(true);
    const avisoVoz = (e) => {
      setAviso(e.detail);
      setAberto(true);
    };
    const fim = () => setLendo(false);
    window.addEventListener("pensa:acessibilidade", pedido);
    window.addEventListener("pensa:aviso-voz", avisoVoz);
    window.addEventListener("pensa:fala-fim", fim);
    return () => {
      window.removeEventListener("pensa:acessibilidade", pedido);
      window.removeEventListener("pensa:aviso-voz", avisoVoz);
      window.removeEventListener("pensa:fala-fim", fim);
    };
  }, []);

  // aberto: Esc fecha e devolve o foco; clicar fora fecha
  useEffect(() => {
    if (!aberto) return;
    painelRef.current?.querySelector("button, [href]")?.focus({ preventScroll: true });
    const tecla = (e) => {
      if (e.key === "Escape" && !document.querySelector(".tour-balao")) {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    const fora = (e) => {
      if (!painelRef.current?.contains(e.target) && !botaoRef.current?.contains(e.target)) setAberto(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fora);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fora);
    };
  }, [aberto]);

  function lerPagina() {
    if (lendo) {
      calar();
      return;
    }
    falar(textoParaLer(document.querySelector("main")));
    setLendo(true);
  }

  function chamarTour() {
    setAberto(false);
    const pagina = document.querySelector("[data-tour-pagina]")?.dataset.tourPagina ?? "geral";
    window.dispatchEvent(new CustomEvent("pensa:tour", { detail: { id: pagina } }));
  }

  return (
    <div className="a11y">
      <button
        ref={botaoRef}
        type="button"
        className="a11y-botao"
        aria-expanded={aberto}
        aria-controls="painel-acessibilidade"
        onClick={() => setAberto(!aberto)}
        data-tour="acessibilidade"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
          <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5l-3.5 6M12 14.5l3.5 6" />
        </svg>
        <span className="a11y-botao-texto">Acessibilidade</span>
        {prefs.voz && (
          <>
            <span className="a11y-ponto" aria-hidden="true" />
            <span className="sr-only">(voz ligada)</span>
          </>
        )}
      </button>

      {aberto && (
        <div
          ref={painelRef}
          id="painel-acessibilidade"
          className="a11y-painel"
          role="region"
          aria-labelledby={tituloId}
        >
          <h2 id={tituloId} className="a11y-titulo">
            Acessibilidade
          </h2>

          {aviso && (
            <p className="a11y-aviso" role="alert">
              {aviso}
            </p>
          )}

          <Interruptor
            ligado={prefs.voz}
            aoMudar={(v) => {
              setAviso(null);
              mudarPreferencia("voz", v);
            }}
            desativado={!ouve}
            descricao={
              ouve
                ? "Fale o nome de um botão e ele é apertado. Usa o reconhecimento de voz do Google, no navegador."
                : "Este navegador não reconhece voz. Use o Chrome ou o Edge."
            }
          >
            Comandos de voz
          </Interruptor>

          {prefs.voz && (
            <details className="a11y-lista" open>
              <summary>O que dá para falar</summary>
              <dl>
                {COMANDOS.map(([dizer, faz]) => (
                  <div key={dizer}>
                    <dt>{dizer}</dt>
                    <dd>{faz}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}

          {fala && (
            <div className="a11y-linha">
              <span className="a11y-nome">
                Ler a página em voz alta
                <span className="a11y-desc">Lê o conteúdo desta tela.</span>
              </span>
              <button type="button" className="botao secundario a11y-acao" onClick={lerPagina}>
                {lendo ? "Parar" : "Ouvir"}
              </button>
            </div>
          )}

          <div className="a11y-linha">
            <span className="a11y-nome" id={`${tituloId}-texto`}>
              Tamanho do texto
            </span>
            <div className="a11y-tamanhos" role="radiogroup" aria-labelledby={`${tituloId}-texto`}>
              {Object.entries(TAMANHOS).map(([id, nome]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={prefs.texto === id}
                  className={prefs.texto === id ? "ativo" : ""}
                  onClick={() => mudarPreferencia("texto", id)}
                >
                  {nome}
                </button>
              ))}
            </div>
          </div>

          <Interruptor ligado={prefs.contraste} aoMudar={(v) => mudarPreferencia("contraste", v)}>
            Alto contraste
          </Interruptor>

          <Interruptor
            ligado={prefs.calmo}
            aoMudar={(v) => mudarPreferencia("calmo", v)}
            descricao="Para as animações do site e dos robôs."
          >
            Menos animação
          </Interruptor>

          <details className="a11y-lista">
            <summary>Atalhos de teclado</summary>
            <dl>
              {ATALHOS.map(([tecla, faz]) => (
                <div key={tecla}>
                  <dt>
                    <kbd>{tecla}</kbd>
                  </dt>
                  <dd>{faz}</dd>
                </div>
              ))}
            </dl>
          </details>

          <div className="a11y-rodape">
            <button type="button" className="botao secundario" onClick={chamarTour}>
              Chamar o Parafuso (tour)
            </button>
            <button
              type="button"
              className="botao discreto"
              onClick={() => {
                setAberto(false);
                botaoRef.current?.focus();
              }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
