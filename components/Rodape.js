"use client";

import Link from "next/link";
import { movimentoReduzido } from "@/lib/acessibilidade";
import { APRESENTACAO, AUTOR, CODIGO, PDF_DO_TRABALHO } from "@/lib/links";
import CabecaRobo from "./CabecaRobo";
import { useT } from "./Idioma";
import { ITENS } from "./Menu";

const avisar = (nome, detail) =>
  window.dispatchEvent(new CustomEvent(nome, { detail }));

// o painel de acessibilidade abre embaixo do botão do topo: sobe a página antes
function abrirAcessibilidade() {
  window.scrollTo({
    top: 0,
    behavior: movimentoReduzido() ? "auto" : "smooth",
  });
  avisar("pensa:acessibilidade", { abrir: true });
}

function chamarTour() {
  const pagina =
    document.querySelector("[data-tour-pagina]")?.dataset.tourPagina ??
    "geral";
  avisar("pensa:tour", { id: pagina });
}

// Rodapé: marca, páginas, links do trabalho e atalhos de ajuda.
export default function Rodape() {
  const t = useT();
  const externo = { target: "_blank", rel: "noopener" };
  return (
    <footer className="rodape">
      <div className="rodape-grade">
        <div className="rodape-marca">
          <Link href="/" className="marca" aria-label={t("Pensa Primeiro, início")}>
            <CabecaRobo />
            Pensa Primeiro
          </Link>
          <p>{t("Antes de perguntar para a IA, tente uma vez.")}</p>
        </div>

        <nav className="rodape-coluna" aria-labelledby="rodape-paginas">
          <h2 id="rodape-paginas">{t("Páginas")}</h2>
          <ul>
            <li>
              <Link href="/">{t("Início")}</Link>
            </li>
            {ITENS.map(([href, nome]) => (
              <li key={href}>
                <Link href={href}>{t(nome)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rodape-coluna">
          <h2>{t("O trabalho")}</h2>
          <ul>
            <li>
              <a href={APRESENTACAO} {...externo}>
                {t("Apresentação ↗")}
              </a>
            </li>
            <li>
              <a href={PDF_DO_TRABALHO} {...externo}>
                {t("Trabalho em PDF ↗")}
              </a>
            </li>
            <li>
              <a href={CODIGO} {...externo}>
                {t("Código no GitHub ↗")}
              </a>
            </li>
          </ul>
        </div>

        <div className="rodape-coluna">
          <h2>{t("Ajuda")}</h2>
          <ul>
            <li>
              <button type="button" onClick={abrirAcessibilidade}>
                {t("Acessibilidade")}
              </button>
            </li>
            <li>
              <button type="button" onClick={chamarTour}>
                {t("Tour com o Parafuso")}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => avisar("pensa:abrir-chat")}>
                {t("Perguntar ao Parafuso")}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="rodape-base">
        <p>
          {t(
            "Trabalho de Interação Humano-Computador, Engenharia de Software, Univille, 2026.",
          )}
        </p>
        <p>
          {t("Feito por {nome}.", { nome: AUTOR })}
        </p>
        <p>{t("Código aberto: Apache 2.0 ou MIT.")}</p>
      </div>
    </footer>
  );
}
