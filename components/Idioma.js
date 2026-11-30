"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useTransition } from "react";
import { COOKIE_IDIOMA, IDIOMAS, traduzir } from "@/lib/i18n";

const IdiomaContexto = createContext("pt");

export function IdiomaProvider({ idioma, children }) {
  return (
    <IdiomaContexto.Provider value={idioma}>{children}</IdiomaContexto.Provider>
  );
}

export const useIdioma = () => useContext(IdiomaContexto);

/** t("texto em português", { vars }) no idioma atual; muda na hora ao trocar o idioma. */
export function useT() {
  const idioma = useIdioma();
  return (texto, vars) => traduzir(idioma, texto, vars);
}

export function mudarIdioma(idioma, router) {
  document.cookie = `${COOKIE_IDIOMA}=${idioma}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
  window.dispatchEvent(new Event("pensa:idioma"));
  router.refresh(); // o servidor desenha de novo no idioma novo
}

/** Botões PT | EN (no topo). */
export function TrocaIdioma({ className = "" }) {
  const idioma = useIdioma();
  const router = useRouter();
  const [, iniciar] = useTransition();
  return (
    <div
      className={`troca-idioma ${className}`}
      role="group"
      aria-label="Idioma / Language"
    >
      {Object.entries(IDIOMAS).map(([id, nome]) => (
        <button
          key={id}
          type="button"
          lang={id === "en" ? "en" : "pt-BR"}
          aria-pressed={idioma === id}
          aria-label={nome}
          onClick={() =>
            idioma !== id && iniciar(() => mudarIdioma(id, router))
          }
        >
          {id.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
