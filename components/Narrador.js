"use client";

import { useEffect } from "react";
import { usePreferencias } from "@/lib/acessibilidade";
import { emFala, narrar, textoParaLer } from "@/lib/voz";

// Narração automática: com ela ligada, o site fala sozinho tudo o que aparece de novo,
// do mesmo jeito que um leitor de tela anunciaria:
// - página ou pergunta nova (o título h1);
// - regiões "ao vivo" (aria-live, role=status/alert): retorno da conferência, dicas
//   que abrem, resultado, balões do tour, resposta dos comandos de voz.
// O que não deve ser lido fica marcado com data-nao-narrar.

const AO_VIVO =
  "[aria-live]:not([aria-live='off']), [role='status'], [role='alert']";

export default function Narrador() {
  const { narrar: ligado } = usePreferencias();

  useEffect(() => {
    if (!ligado) return;
    let fila = [];
    let titulo = null;
    let timer;
    let ultimoH1 = document.querySelector("main h1")?.textContent ?? "";

    const pular = (el) =>
      !el || el.closest("[data-nao-narrar], [aria-hidden='true']");
    const juntar = (texto) => {
      const t = texto.replace(/\s+/g, " ").trim();
      if (t && t !== titulo && !fila.includes(t)) fila.push(t);
    };
    const falarDepois = () => {
      clearTimeout(timer);
      // espera o React terminar de desenhar e junta tudo numa fala só
      timer = setTimeout(() => {
        const texto = emFala([titulo, ...fila].filter(Boolean));
        fila = [];
        titulo = null;
        if (texto) narrar(texto);
      }, 350);
    };

    const obs = new MutationObserver((mudancas) => {
      let mudou = false;
      for (const m of mudancas) {
        const alvo =
          m.target.nodeType === Node.TEXT_NODE
            ? m.target.parentElement
            : m.target;
        if (m.type === "characterData") {
          const regiao = alvo?.closest(AO_VIVO);
          if (regiao && !pular(alvo)) {
            juntar(textoParaLer(regiao));
            mudou = true;
          }
          continue;
        }
        for (const no of m.addedNodes) {
          const el = no.nodeType === Node.TEXT_NODE ? no.parentElement : no;
          if (!el || el.nodeType !== Node.ELEMENT_NODE || pular(el)) continue;
          if (el.closest(AO_VIVO)) {
            // algo novo dentro de uma região ao vivo: lê só a parte nova
            juntar(textoParaLer(no.nodeType === Node.TEXT_NODE ? el : no));
            mudou = true;
          } else {
            // uma região ao vivo inteira apareceu (ex.: o retorno, o balão do tour)
            el.querySelectorAll(AO_VIVO).forEach((r) => {
              if (!pular(r)) {
                juntar(textoParaLer(r));
                mudou = true;
              }
            });
          }
        }
      }
      const h1 = document.querySelector("main h1")?.textContent ?? "";
      if (h1 && h1 !== ultimoH1) {
        ultimoH1 = h1;
        titulo = h1; // página ou pergunta nova: o título vem primeiro
        mudou = true;
      }
      if (mudou) falarDepois();
    });
    obs.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
    // ao abrir o site (ou ligar a narração), diz onde a pessoa está
    if (ultimoH1) {
      titulo = ultimoH1;
      falarDepois();
    }
    return () => {
      obs.disconnect();
      clearTimeout(timer);
    };
  }, [ligado]);

  return null;
}
