"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  mudarPreferencia,
  TEMAS,
  usePreferencias,
  trocarTema,
} from "@/lib/acessibilidade";
import { APRESENTACAO } from "@/lib/links";
import { TrocaIdioma, useT } from "./Idioma";

// Menu hambúrguer: as três linhas viram um X e abre um painel com tudo o que não cabe no
// topo: páginas, idioma, tema, acessibilidade, tours do Parafuso e as dúvidas.
// No computador as páginas também ficam no topo; no celular, só aqui.
// O tour pode abrir e fechar este menu (evento "pensa:abrir" com { alvo: "menu" }).

const PAGINAS = [
  ["/", "Início", "inicio", "O que é o site e como funciona"],
  ["/estudar", "Estudar", "estudar", "Perguntas com dicas aos poucos"],
  ["/confira", "Confira a IA", "confira", "Ache o erro na resposta da IA"],
  ["/painel", "Painel", "painel", "Seu progresso e conquistas"],
  ["/sobre", "Sobre", "sobre", "A pesquisa por trás do site"],
];

const ICONES = {
  inicio: "M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z",
  estudar:
    "M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z",
  confira: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M8 11l2 2 4-4",
  painel: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  sobre: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 11v5M12 8h.01",
};

const Icone = ({ d }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const chamarTour = (id) =>
  window.dispatchEvent(new CustomEvent("pensa:tour", { detail: { id } }));

export default function MenuPrincipal() {
  const t = useT();
  const caminho = usePathname();
  const prefs = usePreferencias();
  const [aberto, setAberto] = useState(false);
  const peloTour = useRef(false);
  const botaoRef = useRef(null);
  const painelRef = useRef(null);

  // fecha ao trocar de página
  const [caminhoAntes, setCaminhoAntes] = useState(caminho);
  if (caminho !== caminhoAntes) {
    setCaminhoAntes(caminho);
    setAberto(false);
  }

  // o tour abre/fecha o menu para mostrar o que tem dentro
  useEffect(() => {
    const passo = (e) => {
      const quer = e.detail?.alvo === "menu";
      if (quer) {
        peloTour.current = true;
        setAberto(true);
      } else if (peloTour.current) {
        peloTour.current = false;
        setAberto(false);
      }
    };
    const fim = () => {
      if (peloTour.current) {
        peloTour.current = false;
        setAberto(false);
      }
    };
    window.addEventListener("pensa:abrir", passo);
    window.addEventListener("pensa:tour-fim", fim);
    return () => {
      window.removeEventListener("pensa:abrir", passo);
      window.removeEventListener("pensa:tour-fim", fim);
    };
  }, []);

  useEffect(() => {
    if (!aberto || peloTour.current) return;
    // foco no primeiro item (se o tour não estiver aberto: o foco é dele)
    if (!document.querySelector(".tour-balao"))
      painelRef.current
        ?.querySelector("a, button")
        ?.focus({ preventScroll: true });
    const tecla = (e) => {
      if (e.key === "Escape" && !document.querySelector(".tour-balao")) {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    const fora = (e) => {
      if (e.target.closest?.(".tour")) return;
      if (
        !painelRef.current?.contains(e.target) &&
        !botaoRef.current?.contains(e.target)
      )
        setAberto(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fora);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fora);
    };
  }, [aberto]);

  const fecharE = (fn) => () => {
    setAberto(false);
    fn();
  };

  return (
    <div className="menu-principal">
      <button
        ref={botaoRef}
        type="button"
        className={`hamburguer ${aberto ? "aberto" : ""}`}
        aria-expanded={aberto}
        aria-controls="menu-principal"
        aria-label={aberto ? t("Fechar menu") : t("Abrir menu")}
        onClick={() => {
          peloTour.current = false;
          setAberto(!aberto);
        }}
        data-tour="hamburguer"
      >
        <span className="hamburguer-linhas" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      {aberto && (
        <>
          <div
            className="menu-fundo"
            aria-hidden="true"
            onClick={() => setAberto(false)}
          />
          <nav
            id="menu-principal"
            ref={painelRef}
            className="menu-painel"
            aria-label={t("Menu")}
          >
            <ul className="menu-paginas" data-tour="menu-paginas">
              {PAGINAS.map(([href, nome, id, desc], i) => (
                <li key={href} style={{ "--i": i }}>
                  <Link
                    href={href}
                    data-tour={id}
                    aria-current={caminho === href ? "page" : undefined}
                    onClick={() => setAberto(false)}
                  >
                    <Icone d={ICONES[id]} />
                    <span>
                      <strong>{t(nome)}</strong>
                      <small>{t(desc)}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="menu-grupo" data-tour="menu-idioma">
              <span className="menu-rotulo">{t("Idioma")}</span>
              <TrocaIdioma />
            </div>

            <div className="menu-grupo" data-tour="menu-tema">
              <span className="menu-rotulo" id="menu-tema">
                {t("Tema")}
              </span>
              <div
                className="menu-segmento"
                role="radiogroup"
                aria-labelledby="menu-tema"
              >
                {Object.entries(TEMAS).map(([id, nome]) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={prefs.tema === id}
                    onClick={(e) => trocarTema(id, e)}
                  >
                    {t(nome)}
                  </button>
                ))}
              </div>
            </div>

            <div className="menu-grupo menu-acoes" data-tour="menu-ajuda">
              <span className="menu-rotulo">{t("Ajuda")}</span>
              <button
                type="button"
                onClick={fecharE(() =>
                  window.dispatchEvent(
                    new CustomEvent("pensa:acessibilidade", {
                      detail: { abrir: true },
                    }),
                  ),
                )}
              >
                {t("Acessibilidade")}
              </button>
              <button
                type="button"
                onClick={fecharE(() =>
                  window.dispatchEvent(new Event("pensa:abrir-chat")),
                )}
              >
                {t("Dúvidas com o Parafuso")}
              </button>
            </div>

            <div className="menu-grupo menu-acoes" data-tour="menu-tours">
              <span className="menu-rotulo">{t("Tours do Parafuso")}</span>
              <button
                type="button"
                onClick={fecharE(() =>
                  chamarTour(
                    document.querySelector("[data-tour-pagina]")?.dataset
                      .tourPagina ?? "geral",
                  ),
                )}
              >
                {t("Tour desta tela")}
              </button>
              <button
                type="button"
                onClick={fecharE(() => chamarTour("acessibilidade"))}
              >
                {t("Tour da acessibilidade")}
              </button>
              <button
                type="button"
                className="menu-mega"
                onClick={fecharE(() => chamarTour("mega"))}
              >
                {t("Mega tour: tudo do site")}
              </button>
            </div>

            <a
              className="menu-rodape"
              href={APRESENTACAO}
              target="_blank"
              rel="noopener"
            >
              {t("Ver a apresentação ↗")}
            </a>
          </nav>
        </>
      )}
    </div>
  );
}
