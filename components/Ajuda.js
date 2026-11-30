"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  classificarLocal,
  DESTINOS,
  MENSAGEM_ESTUDO,
  MENSAGEM_FORA,
} from "@/lib/ajuda";
import { filtrar } from "@/lib/filtro";
import { Ditado } from "./BotoesVoz";
import { useIdioma, useT } from "./Idioma";
import { t as traduzir } from "@/lib/i18n";
import Guia from "./Guia";

// Botão flutuante de dúvidas (todas as páginas) que abre o chat do Parafuso.
// Só fala do site: o que dá, responde aqui mesmo (lib/ajuda.js); o resto vai para
// /api/ajuda, que tem as mesmas travas e a IA com regras rígidas.

const GUARDADO = "pensa-primeiro:ajuda";
const MAX = 300;
const SUGESTOES = [
  "Como o site funciona?",
  "Onde vejo meu progresso?",
  "Me mostra a pergunta livre",
  "Como ligo a leitura em voz alta?",
];
const BOAS_VINDAS = {
  autor: "parafuso",
  texto:
    "E aí! Sou o Parafuso. Tiro dúvidas sobre o site e te levo até qualquer parte dele. Pergunta aí!",
};

const ROTULO_ACAO = (destino, acao, t) => {
  const d = DESTINOS[destino];
  if (destino === "tour") return t("Ver o tour");
  if (!d) return null;
  return acao === "mostrar"
    ? t("Me mostra: {nome}", { nome: t(d.nome) })
    : t("Abrir {nome}", { nome: t(d.nome) });
};

// o filtro é o mesmo do Estudar, mas aqui as mensagens falam do chat
export function mensagemDoFiltro(barrado) {
  if (barrado.motivo === "manipulacao") return MENSAGEM_FORA;
  if (barrado.motivo === "palavrao")
    return "Vamos manter a conversa tranquila? Me pergunta sobre o site que eu ajudo.";
  return "Não entendi. Pode escrever de outro jeito? Pergunta sobre o site, tipo “onde vejo meu progresso?”.";
}

function lerGuardado() {
  try {
    const m = JSON.parse(sessionStorage.getItem(GUARDADO) ?? "null");
    return Array.isArray(m) && m.length ? m : null;
  } catch {
    return null;
  }
}

export default function Ajuda() {
  const t = useT();
  const idioma = useIdioma();
  const [aberto, setAberto] = useState(false);
  // a conversa continua entre as páginas (e some ao fechar a aba). Só aparece com o chat
  // aberto, então ler do sessionStorage aqui não desencontra do HTML do servidor.
  const [mensagens, setMensagens] = useState(
    () => lerGuardado() ?? [BOAS_VINDAS],
  );
  const [texto, setTexto] = useState("");
  const [pensando, setPensando] = useState(false);
  const botaoRef = useRef(null);
  const campoRef = useRef(null);
  const listaRef = useRef(null);
  const tituloId = useId();

  useEffect(() => {
    try {
      sessionStorage.setItem(GUARDADO, JSON.stringify(mensagens.slice(-30)));
    } catch {}
    listaRef.current?.scrollTo({
      top: listaRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [mensagens]);

  useEffect(() => {
    if (!aberto) return;
    campoRef.current?.focus();
    const tecla = (e) => {
      if (e.key === "Escape" && !document.querySelector(".tour-balao")) {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [aberto]);

  function levar(destino, acao) {
    setAberto(false); // sai da frente para o balão e a página aparecerem
    window.dispatchEvent(
      new CustomEvent("pensa:levar", {
        detail: { destino, acao: acao ?? "abrir" },
      }),
    );
  }

  function responder(msg) {
    setMensagens((m) => [...m, { autor: "parafuso", ...msg }]);
    if (msg.automatico && msg.destino)
      setTimeout(() => levar(msg.destino, msg.acao), 700);
  }

  async function enviar(pergunta) {
    const msg = pergunta.trim().slice(0, MAX);
    if (!msg || pensando) return;
    const historico = mensagens
      .filter((m) => m.texto !== BOAS_VINDAS.texto)
      .slice(-4);
    setMensagens((m) => [...m, { autor: "eu", texto: msg }]);
    setTexto("");

    // 1) filtro e respostas prontas, aqui mesmo
    const barrado = filtrar(msg, "tentativa");
    if (barrado) return responder({ texto: mensagemDoFiltro(barrado) });
    const local = classificarLocal(msg);
    if (local.tipo === "fora") return responder({ texto: MENSAGEM_FORA });
    if (local.tipo === "estudo")
      return responder({
        texto: MENSAGEM_ESTUDO,
        destino: "livre",
        acao: "abrir",
        pergunta: msg,
      });
    if (local.tipo === "lugar") {
      const d = DESTINOS[local.destino];
      return responder({
        texto:
          local.acao === "abrir"
            ? traduzir("Bora! Abrindo {nome}…", { nome: traduzir(d.nome) })
            : traduzir("Deixa que eu te mostro onde fica {nome}.", {
                nome: traduzir(d.nome),
              }),
        destino: local.destino,
        acao: local.acao,
        automatico: true,
      });
    }
    if (local.tipo === "pronta") {
      const r = local.resposta;
      return responder({
        texto: r.texto,
        destino: r.destino,
        acao: r.acao,
        automatico: r.id === "tour",
      });
    }

    // 2) o que sobrou: pergunta para o servidor (IA com regras rígidas)
    setPensando(true);
    try {
      const resp = await fetch("/api/ajuda", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mensagem: msg,
          idioma,
          historico: historico.map(({ autor, texto }) => ({ autor, texto })),
        }),
      });
      const dados = await resp.json().catch(() => ({}));
      if (resp.ok && dados.resposta) {
        responder({
          texto: dados.resposta,
          destino: dados.destino ?? undefined,
          acao: dados.acao ?? undefined,
          automatico: dados.tipo === "site" && dados.acao === "abrir",
          pergunta: dados.tipo === "estudo" ? msg : undefined,
        });
      } else {
        responder({
          texto:
            resp.status === 429
              ? "Muita gente perguntando agora. Tenta de novo daqui a pouquinho, ou escolhe uma das sugestões."
              : "Hmm, essa eu não sei responder. Tenta perguntar de outro jeito, ou escolhe uma das sugestões.",
          sugestoes: true,
        });
      }
    } catch {
      responder({
        texto: "Fiquei sem conexão agora. Tenta de novo daqui a pouco.",
        sugestoes: true,
      });
    } finally {
      setPensando(false);
    }
  }

  // dúvida de estudo: leva para o Estudar já com a pergunta escrita
  function estudarIsso(pergunta) {
    try {
      sessionStorage.setItem("pensa-primeiro:pergunta-livre", pergunta);
    } catch {}
    levar("livre", "abrir");
    window.dispatchEvent(new Event("pensa:pergunta-livre"));
  }

  const ultima = mensagens.at(-1);

  return (
    <>
      <button
        ref={botaoRef}
        type="button"
        className={`ajuda-botao ${aberto ? "aberto" : ""}`}
        aria-expanded={aberto}
        aria-controls="ajuda-chat"
        aria-label={
          aberto ? t("Fechar dúvidas sobre o site") : t("Dúvidas sobre o site")
        }
        onClick={() => setAberto(!aberto)}
        data-tip={aberto ? undefined : t("Dúvidas sobre o site")}
        data-tip-alinha="direita"
      >
        {aberto ? (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <span aria-hidden="true">?</span>
        )}
      </button>

      {aberto && (
        <div
          id="ajuda-chat"
          className="ajuda-chat"
          role="dialog"
          aria-labelledby={tituloId}
        >
          <header className="ajuda-topo">
            <Guia tamanho={46} className="ajuda-guia" />
            <div>
              <h2 id={tituloId} className="ajuda-titulo">
                Parafuso
              </h2>
              <p className="ajuda-sub">{t("Dúvidas sobre o site")}</p>
            </div>
          </header>

          <div
            ref={listaRef}
            className="ajuda-lista"
            role="log"
            aria-live="polite"
            aria-label={t("Conversa")}
          >
            {mensagens.map((m, i) => (
              <div
                key={i}
                className={`ajuda-msg ${m.autor === "eu" ? "minha" : "dele"}`}
              >
                <span className="sr-only">
                  {m.autor === "eu" ? t("Você:") : "Parafuso:"}{" "}
                </span>
                <p>{m.autor === "eu" ? m.texto : t(m.texto)}</p>
                {m.autor === "parafuso" &&
                  (m.destino || m.pergunta) &&
                  !m.automatico && (
                    <div className="ajuda-acoes">
                      {m.pergunta ? (
                        <button
                          type="button"
                          onClick={() => estudarIsso(m.pergunta)}
                        >
                          {t("Estudar essa pergunta")}
                        </button>
                      ) : (
                        ROTULO_ACAO(m.destino, m.acao, t) && (
                          <button
                            type="button"
                            onClick={() => levar(m.destino, m.acao)}
                          >
                            {ROTULO_ACAO(m.destino, m.acao, t)}
                          </button>
                        )
                      )}
                    </div>
                  )}
              </div>
            ))}
            {pensando && (
              <div
                className="ajuda-msg dele"
                aria-label={t("Parafuso está pensando")}
              >
                <p className="ajuda-pensando" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </p>
              </div>
            )}
            {(mensagens.length === 1 || ultima?.sugestoes) && !pensando && (
              <div className="ajuda-sugestoes" data-nao-narrar>
                {SUGESTOES.map((s) => (
                  <button key={s} type="button" onClick={() => enviar(t(s))}>
                    {t(s)}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="ajuda-form"
            onSubmit={(e) => {
              e.preventDefault();
              enviar(texto);
            }}
          >
            <label htmlFor="ajuda-campo" className="sr-only">
              {t("Sua dúvida sobre o site")}
            </label>
            <input
              ref={campoRef}
              id="ajuda-campo"
              className="ajuda-campo"
              value={texto}
              onChange={(e) => setTexto(e.target.value.slice(0, MAX))}
              placeholder={t("Pergunte sobre o site…")}
              autoComplete="off"
              maxLength={MAX}
            />
            <button
              type="submit"
              className="ajuda-enviar"
              disabled={!texto.trim() || pensando}
              aria-label={t("Enviar")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <div className="ajuda-rodape">
            <Ditado
              campo="a sua dúvida"
              rotulo="Falar a dúvida"
              aoTexto={(fala) =>
                setTexto((atual) => `${atual} ${fala}`.trim().slice(0, MAX))
              }
              aoEnviar={() =>
                document.getElementById("ajuda-campo")?.form?.requestSubmit()
              }
              aoApagar={() => setTexto("")}
            />
            <span>{t("Só falo do site.")}</span>
          </div>
        </div>
      )}
    </>
  );
}
