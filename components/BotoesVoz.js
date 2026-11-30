"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { calar, falar, ouvir, suportaFalar, suportaOuvir } from "@/lib/voz";

// "true" só no navegador, depois da hidratação (o servidor não sabe se tem microfone)
const nada = () => () => {};
const useSuporte = (teste) => useSyncExternalStore(nada, teste, () => false);

const IconeMicrofone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

const IconeSom = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9v6h4l5 4V5L8 9H4z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
  </svg>
);

/** Botão de ditar: o que a pessoa fala vai para o campo (aoTexto recebe cada frase). */
export function Ditado({ aoTexto, campo = "o campo", className = "" }) {
  const suporta = useSuporte(suportaOuvir);
  const [ouvindo, setOuvindo] = useState(false);
  const [parcial, setParcial] = useState("");
  const [erro, setErro] = useState(null);
  const pararRef = useRef(null);
  const aoTextoRef = useRef(aoTexto);

  useEffect(() => {
    aoTextoRef.current = aoTexto;
  }, [aoTexto]);

  useEffect(() => () => pararRef.current?.(), []);

  if (!suporta) return null;

  function alternar() {
    if (ouvindo) {
      pararRef.current?.();
      return;
    }
    setErro(null);
    pararRef.current = ouvir({
      dono: "ditado",
      continuo: true,
      aoParcial: setParcial,
      aoTexto: (t) => {
        setParcial("");
        aoTextoRef.current?.(t);
      },
      aoErro: (e) =>
        setErro(
          e === "not-allowed" || e === "service-not-allowed"
            ? "O microfone está bloqueado. Libere no cadeado da barra de endereço."
            : e === "no-speech"
              ? "Não ouvi nada. Tente de novo, mais perto do microfone."
              : e === "network"
                ? "Sem internet para o reconhecimento de voz."
                : null,
        ),
      aoFim: () => {
        setOuvindo(false);
        setParcial("");
      },
    });
    setOuvindo(true);
  }

  return (
    <span className={`ditado ${className}`}>
      <button
        type="button"
        className={`botao-voz ${ouvindo ? "ativo" : ""}`}
        onClick={alternar}
        data-tip={ouvindo ? "Clique para parar de ditar." : `Fale e eu escrevo em ${campo}.`}
        data-tip-alinha="esquerda"
      >
        <IconeMicrofone />
        {ouvindo ? "Parar de ditar" : "Ditar"}
      </button>
      <span className="ditado-estado" role="status" data-nao-narrar>
        {ouvindo ? (parcial ? `“${parcial}”` : "Pode falar…") : erro}
      </span>
    </span>
  );
}

/** Botão de ouvir: lê o texto em voz alta (e vira "parar" enquanto lê). */
export function Ouvir({ texto, rotulo = "Ouvir", className = "" }) {
  const suporta = useSuporte(suportaFalar);
  const [lendo, setLendo] = useState(false);

  useEffect(() => {
    const fim = () => setLendo(false);
    // outra leitura começou (ou acabou): este botão volta a "Ouvir"
    window.addEventListener("pensa:fala-fim", fim);
    window.addEventListener("pensa:fala-inicio", fim);
    return () => {
      window.removeEventListener("pensa:fala-fim", fim);
      window.removeEventListener("pensa:fala-inicio", fim);
    };
  }, []);

  if (!suporta) return null;
  const textoFinal = typeof texto === "function" ? texto : () => texto;

  return (
    <button
      type="button"
      className={`botao-voz ${lendo ? "ativo" : ""} ${className}`}
      onClick={() => {
        if (lendo) {
          calar();
          return;
        }
        falar(textoFinal());
        setLendo(true);
      }}
    >
      <IconeSom />
      {lendo ? "Parar" : rotulo}
    </button>
  );
}
