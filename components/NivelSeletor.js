"use client";

import { NIVEIS, mudarNivel, useNivel } from "@/lib/nivel";
import { useT } from "./Idioma";

// Seletor do nível de ajuda: três botões lado a lado (Fácil · Médio · Difícil).
export default function NivelSeletor({ compacto = false }) {
  const nivel = useNivel();
  const t = useT();
  return (
    <div className={`nivel ${compacto ? "nivel-compacto" : ""}`}>
      <span className="nivel-rotulo" id="nivel-rotulo">
        {t("Nível de ajuda")}
      </span>
      <div
        className="nivel-opcoes"
        role="radiogroup"
        aria-labelledby="nivel-rotulo"
      >
        {Object.entries(NIVEIS).map(([id, n]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={nivel === id}
            className={nivel === id ? "ativo" : ""}
            onClick={() => mudarNivel(id)}
            data-tip={t(n.descricao)}
            data-tip-lado="baixo"
          >
            {t(n.nome)}
          </button>
        ))}
      </div>
      {!compacto && (
        <span className="nivel-descricao">{t(NIVEIS[nivel].descricao)}</span>
      )}
    </div>
  );
}
