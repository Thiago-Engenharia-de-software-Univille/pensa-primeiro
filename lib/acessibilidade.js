"use client";

import { useSyncExternalStore } from "react";
import { CHAVE_ACESSIBILIDADE as CHAVE } from "./acessibilidadeInicio";

// Preferências de acessibilidade (guardadas no navegador) e aplicadas no <html>
// como atributos: data-texto, data-contraste, data-calmo. O CSS cuida do resto.
export const PADRAO = {
  texto: "normal",
  contraste: false,
  calmo: false,
  voz: false, // comandos de voz
  narrar: false, // lê sozinho tudo o que aparece (retorno, dicas, tour, página nova)
  vozNome: "", // voz escolhida; vazio = a mais natural disponível
  ritmo: 1, // velocidade da fala: 0,5× a 5× (vozes do navegador param antes)
  lerAoPassar: false, // fala o que está embaixo do mouse e o que recebe o foco do teclado
  tema: "auto", // auto (o do sistema) | claro | escuro
  parafuso: true, // o Parafuso explica as telas novas na primeira visita
};
export const TEMAS = { auto: "Automático", claro: "Claro", escuro: "Escuro" };
export const TAMANHOS = { normal: "Normal", grande: "Grande", maior: "Maior" };
export const RITMO_MIN = 0.5;
export const RITMO_MAX = 5;
export const ATALHOS_RITMO = [
  ["Normal", 1],
  ["1,5×", 1.5],
  ["2×", 2],
  ["3×", 3],
  ["5×", 5],
];
export const formatarRitmo = (r) => {
  const ingles =
    typeof document !== "undefined" &&
    document.documentElement.lang?.startsWith("en");
  return `${Number(r).toLocaleString(ingles ? "en-US" : "pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 })}×`;
};

const EVENTO = "pensa-primeiro:acessibilidade-mudou";

let cache = null;
let cacheBruto;

function ler() {
  let bruto = null;
  try {
    bruto = localStorage.getItem(CHAVE);
  } catch {}
  if (bruto !== cacheBruto || !cache) {
    cacheBruto = bruto;
    try {
      cache = { ...PADRAO, ...(bruto ? JSON.parse(bruto) : {}) };
    } catch {
      cache = { ...PADRAO };
    }
  }
  return cache;
}

function assinar(avisar) {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

export const lerPreferencias = () =>
  typeof window === "undefined" ? PADRAO : ler();

export function usePreferencias() {
  return useSyncExternalStore(assinar, ler, () => PADRAO);
}

export function aplicar(p) {
  const html = document.documentElement;
  if (p.texto === "normal") delete html.dataset.texto;
  else html.dataset.texto = p.texto;
  if (p.contraste) html.dataset.contraste = "";
  else delete html.dataset.contraste;
  if (p.calmo) html.dataset.calmo = "";
  else delete html.dataset.calmo;
  if (p.tema === "escuro" || p.tema === "claro") html.dataset.tema = p.tema;
  else delete html.dataset.tema;
}

export function mudarPreferencia(nome, valor) {
  const nova = { ...ler(), [nome]: valor };
  try {
    localStorage.setItem(CHAVE, JSON.stringify(nova));
  } catch {}
  aplicar(nova);
  window.dispatchEvent(new Event(EVENTO));
}

/** Animações reduzidas: pela preferência do sistema ou pela do site. */
export const movimentoReduzido = () =>
  typeof window !== "undefined" &&
  (document.documentElement.dataset.calmo !== undefined ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

/**
 * Troca o tema com transição suave. Onde o navegador tem View Transitions, o tema novo
 * se espalha num círculo a partir do ponto clicado; senão, as cores esmaecem rapidinho.
 * Com "menos animação", troca na hora.
 */
export function trocarTema(tema, evento) {
  const html = document.documentElement;
  const aplicarTema = () => mudarPreferencia("tema", tema);
  if (movimentoReduzido()) return aplicarTema();

  if (!document.startViewTransition) {
    html.classList.add("trocando-tema");
    aplicarTema();
    setTimeout(() => html.classList.remove("trocando-tema"), 450);
    return;
  }

  const alvo = evento?.currentTarget?.getBoundingClientRect?.();
  const x = alvo ? alvo.left + alvo.width / 2 : window.innerWidth / 2;
  const y = alvo ? alvo.top + alvo.height / 2 : window.innerHeight / 2;
  const raio = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const transicao = document.startViewTransition(aplicarTema);
  transicao.ready
    .then(() =>
      html.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${raio}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 550,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
}
