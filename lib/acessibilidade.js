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
  velocidade: "normal",
};
export const TAMANHOS = { normal: "Normal", grande: "Grande", maior: "Maior" };
export const VELOCIDADES = { devagar: ["Devagar", 0.85], normal: ["Normal", 1], rapida: ["Rápida", 1.2] };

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

export const lerPreferencias = () => (typeof window === "undefined" ? PADRAO : ler());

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
