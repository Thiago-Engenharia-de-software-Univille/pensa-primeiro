"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  lerPreferencias,
  movimentoReduzido,
  mudarPreferencia,
} from "@/lib/acessibilidade";
import { useT } from "./Idioma";
import { calar } from "@/lib/voz";
import { Ouvir } from "./BotoesVoz";
import Guia from "./Guia";

// Tour com balões: o Parafuso (o robozinho da manutenção) aponta para cada parte da tela
// e explica. Aparece sozinho na primeira visita (guardado no navegador) e pode ser
// chamado de novo pelo painel de acessibilidade ou pela voz ("tour").
//
// passos: [{ alvo?: seletor CSS, titulo, texto, humor?, acoes?: [{ rotulo, href }] }]
// Um passo cujo alvo não está na tela é pulado (ex.: o robô só existe no início).
// depoisDe: só abre sozinho depois que outro tour já foi visto.

const chave = (id) => `pensa-primeiro:tour-${id}`;

export function tourVisto(id) {
  try {
    return localStorage.getItem(chave(id)) === "1";
  } catch {
    return true; // sem armazenamento: não insiste a cada página
  }
}

function marcarVisto(id) {
  try {
    localStorage.setItem(chave(id), "1");
  } catch {}
}

function achar(seletor) {
  const el = document.querySelector(seletor);
  return el && el.getClientRects().length ? el : null;
}

const FOLGA = 8; // espaço em volta do destaque
const MARGEM = 16; // distância mínima da borda da tela

export default function Tour({
  id,
  passos,
  depoisDe = null,
  automatico = true,
}) {
  const router = useRouter();
  const t = useT();
  const [pulando, setPulando] = useState(false); // perguntando: pular só esta tela ou todos?
  const [lista, setLista] = useState(null); // passos que existem nesta tela; null = fechado
  const [indice, setIndice] = useState(0);
  const [ret, setRet] = useState(null);
  const [tela, setTela] = useState({ l: 0, a: 0 });
  const [altura, setAltura] = useState(300); // altura real do balão, medida depois de desenhar
  const balaoRef = useRef(null);
  const principalRef = useRef(null);
  const focoAntes = useRef(null);
  const base = useId();

  const abrir = useCallback(
    (outros) => {
      const existentes = (outros ?? passos).filter(
        (p) => !p.alvo || achar(p.alvo),
      );
      if (!existentes.length) return;
      focoAntes.current = document.activeElement;
      setPulando(false);
      setIndice(0);
      setLista(existentes);
    },
    [passos],
  );

  const fechar = useCallback(() => {
    marcarVisto(id);
    calar();
    setLista(null);
    setRet(null);
    const antes = focoAntes.current;
    if (antes && document.contains(antes))
      antes.focus?.({ preventScroll: true });
    window.dispatchEvent(new CustomEvent("pensa:tour-fim", { detail: { id } }));
  }, [id]);

  // primeira visita: abre sozinho (depois do outro tour, se houver)
  useEffect(() => {
    if (!automatico) return;
    let timer;
    const tentar = () => {
      if (!lerPreferencias().parafuso) return; // a pessoa desligou os tours
      if (tourVisto(id) || (depoisDe && !tourVisto(depoisDe))) return;
      if (document.querySelector(".tour-balao")) return;
      clearTimeout(timer);
      timer = setTimeout(abrir, 800);
    };
    tentar();
    window.addEventListener("pensa:tour-fim", tentar);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pensa:tour-fim", tentar);
    };
  }, [id, depoisDe, abrir, automatico]);

  // chamado de novo (painel de acessibilidade, voz)
  useEffect(() => {
    const pedido = (e) => {
      if (e.detail?.id === id) abrir(e.detail.passos); // passos avulsos (ex.: o chat apontando algo)
    };
    window.addEventListener("pensa:tour", pedido);
    return () => window.removeEventListener("pensa:tour", pedido);
  }, [id, abrir]);

  const passo = lista?.[indice];

  // leva o alvo para a tela e acompanha rolagem/redimensionamento
  useEffect(() => {
    if (!passo) return;
    const medir = () => {
      setTela({ l: window.innerWidth, a: window.innerHeight });
      const el = passo.alvo && achar(passo.alvo);
      if (!el) return setRet(null);
      const r = el.getBoundingClientRect();
      setRet({ x: r.left, y: r.top, l: r.width, a: r.height });
    };
    const el = passo.alvo && achar(passo.alvo);
    if (el) {
      const r = el.getBoundingClientRect();
      const comportamento = movimentoReduzido() ? "auto" : "smooth";
      // alvo alto (textarea, robô): topo dele perto do alto da tela, sobra espaço para o balão
      if (r.height > window.innerHeight * 0.3)
        window.scrollTo({
          top: window.scrollY + r.top - 90,
          behavior: comportamento,
        });
      else el.scrollIntoView({ block: "center", behavior: comportamento });
    }
    medir();
    let quadro;
    const agendar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(medir);
    };
    const t1 = setTimeout(medir, 380);
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      clearTimeout(t1);
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, [passo]);

  // foco no botão principal a cada passo (teclado e leitor de tela já começam ali)
  useEffect(() => {
    if (passo) principalRef.current?.focus({ preventScroll: true });
  }, [passo, pulando]);

  // mede o balão a cada passo para saber se cabe embaixo ou em cima do destaque
  useLayoutEffect(() => {
    const h = balaoRef.current?.offsetHeight;
    if (h && Math.abs(h - altura) > 2) setAltura(h);
  }, [passo, tela.l, altura]);

  if (!passo) return null;

  const ultimo = indice === lista.length - 1;
  const pularTodos = () => {
    mudarPreferencia("parafuso", false); // volta a ligar em Acessibilidade
    fechar();
  };
  const proximo = () => (ultimo ? fechar() : setIndice(indice + 1));
  const anterior = () => indice > 0 && setIndice(indice - 1);

  function teclas(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      fechar();
    } else if (e.key === "Tab") {
      // o foco fica dentro do balão enquanto ele está aberto
      const focaveis = [
        ...balaoRef.current.querySelectorAll("button, a[href]"),
      ];
      const i = focaveis.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        focaveis.at(-1).focus();
      } else if (!e.shiftKey && i === focaveis.length - 1) {
        e.preventDefault();
        focaveis[0].focus();
      }
    }
  }

  // posição do balão: embaixo do alvo, ou em cima se não couber; centralizado sem alvo
  const largura = Math.min(390, tela.l - MARGEM * 2);
  let estilo;
  let lado = "centro";
  let ponta = largura / 2;
  if (ret) {
    const meio = ret.x + ret.l / 2;
    const esquerda = Math.min(
      Math.max(meio - largura / 2, MARGEM),
      tela.l - largura - MARGEM,
    );
    ponta = Math.min(Math.max(meio - esquerda, 28), largura - 28);
    const precisa = altura + FOLGA + 14 + MARGEM;
    const espacoBaixo = tela.a - (ret.y + ret.a);
    if (espacoBaixo >= precisa) {
      lado = "baixo";
      estilo = { left: esquerda, top: ret.y + ret.a + FOLGA + 14 };
    } else if (ret.y >= precisa) {
      lado = "cima";
      estilo = { left: esquerda, bottom: tela.a - ret.y + FOLGA + 14 };
    } else {
      // alvo grande: o balão fica no canto com mais espaço, por cima de parte do destaque
      lado = "solto";
      estilo =
        espacoBaixo >= ret.y
          ? { left: esquerda, bottom: MARGEM }
          : { left: esquerda, top: MARGEM };
    }
  }

  const tituloId = `${base}-titulo`;
  const textoId = `${base}-texto`;

  return createPortal(
    <div className="tour">
      <div className={`tour-fundo ${ret ? "" : "escuro"}`} aria-hidden="true" />
      {ret && (
        <div
          className="tour-foco"
          aria-hidden="true"
          style={{
            left: ret.x - FOLGA,
            top: ret.y - FOLGA,
            width: ret.l + FOLGA * 2,
            height: ret.a + FOLGA * 2,
          }}
        />
      )}
      <div
        ref={balaoRef}
        className={`tour-balao lado-${lado}`}
        style={{ ...estilo, width: largura, "--ponta": `${ponta}px` }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={textoId}
        onKeyDown={teclas}
      >
        <Guia
          key={indice}
          className="tour-guia"
          humor={ultimo ? "comemorando" : (passo.humor ?? "falando")}
        />
        <div className="tour-conteudo" aria-live="polite">
          <p className="tour-passo">
            {t("Passo {n} de {total}", { n: indice + 1, total: lista.length })}
          </p>
          <h2 id={tituloId} className="tour-titulo">
            {t(passo.titulo)}
          </h2>
          <p id={textoId} className="tour-texto">
            {t(passo.texto)}
          </p>
        </div>
        <div className="tour-pontos" aria-hidden="true">
          {lista.map((_, i) => (
            <span
              key={i}
              className={i === indice ? "atual" : i < indice ? "feito" : ""}
            />
          ))}
        </div>
        <div className="tour-acoes">
          {pulando ? (
            <>
              <p className="tour-pular-pergunta">
                {t("Pular só esta tela ou todos os tours?")}
              </p>
              <button
                ref={principalRef}
                type="button"
                className="botao"
                onClick={fechar}
              >
                {t("Só esta tela")}
              </button>
              <button
                type="button"
                className="botao secundario"
                onClick={pularTodos}
              >
                {t("Todos os tours")}
              </button>
              <button
                type="button"
                className="botao discreto"
                onClick={() => setPulando(false)}
              >
                {t("Voltar")}
              </button>
            </>
          ) : passo.acoes ? (
            passo.acoes.map((a, i) => (
              <button
                key={a.rotulo}
                ref={i === 0 ? principalRef : null}
                type="button"
                className={i === 0 ? "botao" : "botao secundario"}
                onClick={() => {
                  fechar();
                  if (a.href) router.push(a.href);
                  a.aoClicar?.();
                }}
              >
                {t(a.rotulo)}
              </button>
            ))
          ) : (
            <>
              <button
                ref={principalRef}
                type="button"
                className="botao"
                onClick={proximo}
              >
                {t(passo.botao ?? "Próximo")}
              </button>
              {indice > 0 && (
                <button
                  type="button"
                  className="botao secundario"
                  onClick={anterior}
                >
                  {t("Anterior")}
                </button>
              )}
            </>
          )}
          {!pulando && (
            <span className="tour-extras">
              <Ouvir
                texto={() => `${t(passo.titulo)}. ${t(passo.texto)}`}
                rotulo={t("Ouvir")}
              />
              {!ultimo && (
                <button
                  type="button"
                  className="botao discreto"
                  onClick={() => setPulando(true)}
                >
                  {t("Pular tour")}
                </button>
              )}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
