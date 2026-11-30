"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { calar, falar, ouvir, suportaFalar, suportaOuvir } from "@/lib/voz";
import { useT } from "./Idioma";

// "true" só no navegador, depois da hidratação (o servidor não sabe se tem microfone)
const nada = () => () => {};
const useSuporte = (teste) => useSyncExternalStore(nada, teste, () => false);

const IconeMicrofone = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

const IconeSom = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 9v6h4l5 4V5L8 9H4z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
  </svg>
);

const normalizar = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

// palavras de comando ditas no fim da resposta: "… conferir", "… enviar", "… pronto"
const ENVIAR =
  /(^|\s)(conferir( minha resposta)?|confere|enviar|envia|pronto|check( my answer)?|send|submit|done)$/;
const COMANDO_NO_FIM =
  /\s*\b(conferir( minha resposta)?|confere|enviar|envia|pronto|check( my answer)?|send|submit|done)[.!]?\s*$/i;
const APAGAR =
  /^(apagar tudo|apaga tudo|limpar tudo|clear( all)?|delete all|erase all)$/;

function mensagemDeErro(e, t) {
  if (e === "not-allowed" || e === "service-not-allowed")
    return t(
      "O microfone está bloqueado. Libere no cadeado da barra de endereço.",
    );
  if (e === "no-speech")
    return t("Não ouvi nada. Tente de novo, mais perto do microfone.");
  if (e === "network") return t("Sem internet para o reconhecimento de voz.");
  return null;
}

/**
 * Responder falando: o que a pessoa fala vai para o campo (aoTexto recebe cada frase).
 * Com aoEnviar, dizer "conferir" (ou "enviar", "pronto") no fim envia a resposta;
 * com aoApagar, "apagar tudo" limpa o campo. Assim dá para responder sem teclado nem mouse.
 */
export function Ditado({
  aoTexto,
  aoEnviar,
  aoApagar,
  campo = "o campo",
  rotulo,
  className = "",
}) {
  const t = useT();
  const suporta = useSuporte(suportaOuvir);
  const [ouvindo, setOuvindo] = useState(false);
  const [parcial, setParcial] = useState("");
  const [erro, setErro] = useState(null);
  const pararRef = useRef(null);
  const chamadas = useRef({ aoTexto, aoEnviar, aoApagar });

  useEffect(() => {
    chamadas.current = { aoTexto, aoEnviar, aoApagar };
  }, [aoTexto, aoEnviar, aoApagar]);

  useEffect(() => () => pararRef.current?.(), []);

  if (!suporta) return null;

  function recebeu(frase) {
    const {
      aoTexto: escrever,
      aoEnviar: enviar,
      aoApagar: apagar,
    } = chamadas.current;
    const n = normalizar(frase);
    if (apagar && APAGAR.test(n)) return apagar();
    if (enviar && ENVIAR.test(n)) {
      // o que veio antes do comando ainda é resposta ("acho que é 60 conferir")
      const antes = frase.replace(COMANDO_NO_FIM, "").trim();
      if (antes) escrever?.(antes);
      pararRef.current?.();
      setTimeout(() => chamadas.current.aoEnviar?.(), 150); // deixa o campo atualizar antes
      return;
    }
    escrever?.(frase);
  }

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
      aoTexto: (frase) => {
        setParcial("");
        recebeu(frase);
      },
      aoErro: (e) => setErro(mensagemDeErro(e, t)),
      aoFim: () => {
        setOuvindo(false);
        setParcial("");
      },
    });
    setOuvindo(true);
  }

  const dica = aoEnviar
    ? t("Pode falar… diga “conferir” quando terminar.")
    : t("Pode falar…");

  return (
    <span className={`ditado ${className}`}>
      <button
        type="button"
        className={`botao-voz ${ouvindo ? "ativo" : ""}`}
        onClick={alternar}
        data-tip={
          ouvindo
            ? t("Clique para parar de ditar.")
            : t("Fale e eu escrevo em {campo}.", { campo: t(campo) })
        }
        data-tip-alinha="esquerda"
      >
        <IconeMicrofone />
        {ouvindo ? t("Parar de ouvir") : t(rotulo ?? "Ditar")}
      </button>
      <span className="ditado-estado" role="status" data-nao-narrar>
        {ouvindo ? (parcial ? `“${parcial}”` : dica) : erro}
      </span>
    </span>
  );
}

const NUMEROS = {
  1: 0,
  um: 0,
  uma: 0,
  primeira: 0,
  primeiro: 0,
  one: 0,
  first: 0,
  2: 1,
  dois: 1,
  duas: 1,
  segunda: 1,
  segundo: 1,
  two: 1,
  second: 1,
  3: 2,
  tres: 2,
  terceira: 2,
  terceiro: 2,
  three: 2,
  third: 2,
  4: 3,
  quatro: 3,
  quarta: 3,
  quarto: 3,
  four: 3,
  fourth: 3,
};

/** Acha a opção falada: pelo número ("frase 2", "a segunda") ou por um pedaço do texto. */
export function opcaoFalada(fala, opcoes) {
  const n = normalizar(fala);
  for (const palavra of n.split(" ").reverse())
    if (palavra in NUMEROS && NUMEROS[palavra] < opcoes.length)
      return NUMEROS[palavra];
  const palavras = n.split(" ").filter((p) => p.length > 2);
  let melhor = -1;
  let nota = 0;
  opcoes.forEach((o, i) => {
    const da = new Set(normalizar(o).split(" "));
    const iguais = palavras.filter((p) => da.has(p)).length;
    const v = palavras.length ? iguais / palavras.length : 0;
    if (v > nota) {
      nota = v;
      melhor = i;
    }
  });
  return nota >= 0.5 ? melhor : -1;
}

/** Responder por voz numa lista de opções (Confira a IA): fala o número ou um pedaço da frase. */
export function EscolherPorVoz({
  opcoes,
  aoEscolher,
  desativado = false,
  className = "",
}) {
  const t = useT();
  const suporta = useSuporte(suportaOuvir);
  const [ouvindo, setOuvindo] = useState(false);
  const [aviso, setAviso] = useState(null);
  const pararRef = useRef(null);

  useEffect(() => () => pararRef.current?.(), []);
  if (!suporta) return null;

  function comecar() {
    if (ouvindo) return pararRef.current?.();
    setAviso(null);
    pararRef.current = ouvir({
      dono: "ditado",
      continuo: false,
      aoTexto: (fala) => {
        const i = opcaoFalada(fala, opcoes);
        if (i >= 0) {
          setAviso(
            t("Ouvi “{fala}”: escolhi a frase {n}.", { fala, n: i + 1 }),
          );
          aoEscolher(i);
        } else
          setAviso(
            t("Não entendi “{fala}”. Diga o número da frase, de 1 a {total}.", {
              fala,
              total: opcoes.length,
            }),
          );
      },
      aoErro: (e) => setAviso(mensagemDeErro(e, t)),
      aoFim: () => setOuvindo(false),
    });
    setOuvindo(true);
  }

  return (
    <span className={`ditado ${className}`}>
      <button
        type="button"
        className={`botao-voz ${ouvindo ? "ativo" : ""}`}
        onClick={comecar}
        disabled={desativado}
        data-tour="voz-confira"
      >
        <IconeMicrofone />
        {ouvindo
          ? t("Ouvindo… diga o número da frase")
          : t("Responder por voz")}
      </button>
      <span className="ditado-estado" role="status">
        {aviso}
      </span>
    </span>
  );
}

/** Botão de ouvir: lê o texto em voz alta (e vira "parar" enquanto lê). */
export function Ouvir({ texto, rotulo = "Ouvir", className = "" }) {
  const t = useT();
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
      {lendo ? t("Parar") : t(rotulo)}
    </button>
  );
}
