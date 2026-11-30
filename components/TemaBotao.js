"use client";

import { useSyncExternalStore } from "react";
import { mudarPreferencia, usePreferencias } from "@/lib/acessibilidade";
import { useT } from "./Idioma";

// Sol ↔ lua: troca entre tema claro e escuro com um toque.
// Só o símbolo (o nome vai no aria-label e no tooltip). A animação: no escuro, os raios
// do sol giram e encolhem e uma "sombra" desliza sobre o círculo, que vira lua.

const consulta = () => window.matchMedia("(prefers-color-scheme: dark)");
const assinar = (avisar) => {
  const m = consulta();
  m.addEventListener("change", avisar);
  return () => m.removeEventListener("change", avisar);
};
const sistemaEscuro = () => consulta().matches;

export default function TemaBotao({ className = "" }) {
  const t = useT();
  const { tema } = usePreferencias();
  const sistema = useSyncExternalStore(assinar, sistemaEscuro, () => false);
  const escuro = tema === "escuro" || (tema !== "claro" && sistema);
  const rotulo = escuro
    ? t("Mudar para o tema claro")
    : t("Mudar para o tema escuro");

  return (
    <button
      type="button"
      className={`tema-botao ${escuro ? "escuro" : ""} ${className}`}
      onClick={() => mudarPreferencia("tema", escuro ? "claro" : "escuro")}
      aria-label={rotulo}
      data-tip={rotulo}
      data-tip-lado="baixo"
      data-tip-alinha="direita"
      data-tour="tema"
    >
      <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
        <defs>
          <mask id="tema-mascara">
            <rect width="32" height="32" fill="#fff" />
            <circle className="tema-sombra" cx="30" cy="4" r="9" fill="#000" />
          </mask>
        </defs>
        <circle
          className="tema-astro"
          cx="16"
          cy="16"
          r="7"
          mask="url(#tema-mascara)"
        />
        <g className="tema-raios">
          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={i}
              x1="16"
              y1="2.5"
              x2="16"
              y2="5.5"
              transform={`rotate(${i * 45} 16 16)`}
            />
          ))}
        </g>
      </svg>
    </button>
  );
}
