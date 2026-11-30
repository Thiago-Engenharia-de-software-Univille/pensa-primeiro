"use client";

import { useEffect } from "react";
import { usePreferencias } from "@/lib/acessibilidade";
import { destacar, emFala, falar, textoParaLer } from "@/lib/voz";

// "Ler ao passar o mouse": fala o que está embaixo do mouse e também o que recebe o foco
// do teclado (Tab), do jeito que um leitor de tela faz: nome, tipo e estado.
// Ex.: "Conferir minha resposta, botão." / "Painel, link, página atual."

const INTERATIVO =
  "a[href], button, input, textarea, select, summary, [role='button'], [role='radio'], [role='switch'], [role='tab'], [role='option'], [role='img'][aria-label]";
const TEXTO = "h1, h2, h3, h4, p, li, dt, dd, blockquote, figcaption, caption, th, td, pre, label, legend";

function nomeDe(el) {
  const rotulado = el.getAttribute("aria-labelledby");
  if (rotulado)
    return rotulado
      .split(/\s+/)
      .map((id) => textoParaLer(document.getElementById(id)))
      .join(" ");
  if (el.getAttribute("aria-label")) return el.getAttribute("aria-label");
  if (el.labels?.length) return textoParaLer(el.labels[0]);
  return textoParaLer(el) || el.title || el.placeholder || "";
}

function papelDe(el) {
  const papel = el.getAttribute("role");
  if (papel === "switch") return "interruptor";
  if (papel === "radio" || papel === "option") return "opção";
  if (papel === "tab") return "aba";
  if (papel === "img") return "imagem";
  if (el.matches("a")) return "link";
  if (el.matches("textarea, input[type='text'], input:not([type])")) return "campo de texto";
  if (el.matches("input[type='range']")) return "controle deslizante";
  if (el.matches("select")) return "lista de opções";
  if (el.matches("summary")) return "seção que abre";
  return "botão";
}

function estadoDe(el) {
  const estado = [];
  if (el.getAttribute("aria-current") === "page") estado.push("página atual");
  const marcado = el.getAttribute("aria-checked");
  if (marcado) estado.push(el.getAttribute("role") === "switch" ? (marcado === "true" ? "ligado" : "desligado") : marcado === "true" ? "selecionada" : "");
  if (el.getAttribute("aria-pressed") === "true") estado.push("marcado");
  if (el.getAttribute("aria-selected") === "true") estado.push("selecionada");
  if (el.getAttribute("aria-haspopup") === "listbox") estado.push("lista de opções");
  const aberto = el.getAttribute("aria-expanded") ?? (el.matches("summary") ? String(el.parentElement?.open) : null);
  if (aberto) estado.push(aberto === "true" ? "aberto" : "fechado");
  if (el.disabled || el.getAttribute("aria-disabled") === "true") estado.push("desativado");
  if (el.matches("input[type='range']")) estado.push(el.getAttribute("aria-valuetext") || el.value);
  return estado.filter(Boolean).join(", ");
}

function descrever(el) {
  if (el.matches(INTERATIVO)) {
    const nome = nomeDe(el).replace(/[.!?…:;,\s]+$/, "");
    const partes = [nome ? `${nome}, ${papelDe(el)}` : papelDe(el)];
    const estado = estadoDe(el);
    if (estado) partes.push(estado);
    if (el.matches("textarea, input[type='text']") && el.value.trim())
      partes.push(`Escrito: ${el.value.trim().slice(0, 160)}`);
    const dica = el.getAttribute("aria-description");
    if (dica) partes.push(dica);
    return emFala(partes);
  }
  const texto = textoParaLer(el);
  return el.matches("h1, h2, h3, h4") ? emFala([`${texto.replace(/[.!?…:;,\s]+$/, "")}, título`]) : texto;
}

function alvoDe(no) {
  const el = no?.nodeType === Node.ELEMENT_NODE ? no : no?.parentElement;
  if (!el || el.closest("[aria-hidden='true'], [data-nao-narrar]")) return null;
  return el.closest(INTERATIVO) || el.closest(TEXTO);
}

export default function LeitorDoMouse() {
  const { lerAoPassar } = usePreferencias();

  useEffect(() => {
    if (!lerAoPassar) return;
    let ultimo = null;
    let timer;

    const ler = (el, imediato) => {
      if (!el || el === ultimo) return;
      ultimo = el;
      clearTimeout(timer);
      // um pequeno atraso no mouse: passar por cima de vários itens não vira uma metralhadora
      timer = setTimeout(
        () => {
          const texto = descrever(el);
          if (!texto) return;
          falar(texto);
          destacar(el);
        },
        imediato ? 0 : 220,
      );
    };

    const mouse = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      ler(alvoDe(e.target), false);
    };
    const foco = (e) => {
      if (e.target === document.querySelector("main")) return;
      ler(alvoDe(e.target), true);
    };
    const saiu = (e) => {
      if (!e.relatedTarget) {
        ultimo = null;
        clearTimeout(timer);
      }
    };

    document.addEventListener("pointerover", mouse);
    document.addEventListener("focusin", foco);
    document.addEventListener("pointerout", saiu);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", mouse);
      document.removeEventListener("focusin", foco);
      document.removeEventListener("pointerout", saiu);
      destacar(null);
    };
  }, [lerAoPassar]);

  return null;
}
