"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CabecaRobo from "@/components/CabecaRobo";
import { EscolherPorVoz, Ouvir } from "@/components/BotoesVoz";
import { useIdioma, useT } from "@/components/Idioma";
import Tour from "@/components/Tour";
import { rodadaNoIdioma, rodadas as originais } from "@/lib/confira";
import { TOUR_CONFIRA } from "@/lib/tours";
import { registrarConferencia } from "@/lib/historico";
import styles from "./confira.module.css";

// Cada rodada tem o seu endereço (/confira?r=2, e /confira?r=fim para o resultado), então
// o "Voltar" do site, do navegador e do celular andam uma rodada de cada vez.
// Atalhos: teclas 1 a 4 escolhem a frase; ← e → trocam de rodada.
export default function Confira() {
  const router = useRouter();
  const params = useSearchParams();
  const [escolhas, setEscolhas] = useState({}); // rodadaId → índice da frase escolhida
  const t = useT();
  const idioma = useIdioma();
  const rodadas = originais.map((rd) => rodadaNoIdioma(rd, idioma));

  const r = params.get("r");
  const terminou = r === "fim";
  const indice = terminou
    ? rodadas.length
    : Math.min(Math.max(Number(r) || 1, 1), rodadas.length) - 1;
  const rodada = rodadas[indice];
  const escolha = rodada ? escolhas[rodada.id] : undefined;
  const respondeu = escolha !== undefined;
  const acertou = (rd) => escolhas[rd.id] === rd.erro;
  const acertos = rodadas.filter(
    (rd) => escolhas[rd.id] !== undefined && acertou(rd),
  ).length;
  const respondidas = rodadas.filter(
    (rd) => escolhas[rd.id] !== undefined,
  ).length;

  function ir(destino) {
    router.push(`/confira?r=${destino}`, { scroll: false });
  }

  function escolher(i) {
    if (!rodada || respondeu) return;
    setEscolhas((e) => ({ ...e, [rodada.id]: i }));
    // guarda a matéria em português (o painel traduz na hora de mostrar)
    const original = originais.find((rd) => rd.id === rodada.id);
    registrarConferencia({
      rodadaId: rodada.id,
      materia: original.materia,
      acertou: i === rodada.erro,
    });
  }

  function proxima() {
    ir(indice + 1 >= rodadas.length ? "fim" : indice + 2);
  }

  function anterior() {
    if (indice > 0) ir(indice);
  }

  function recomecar() {
    setEscolhas({});
    ir(1);
  }

  // atalhos de teclado
  useEffect(() => {
    function tecla(e) {
      if (
        e.target.closest?.("input, textarea") ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      if (!terminou && /^[1-4]$/.test(e.key)) escolher(Number(e.key) - 1);
      else if (e.key === "ArrowRight" && !terminou) proxima();
      else if (e.key === "ArrowLeft" && indice > 0) anterior();
    }
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  });

  return (
    <section className={styles.tela}>
      <header className={styles.cabeca}>
        <h1 className={styles.titulo}>{t("Confira a IA")}</h1>
        <p className={styles.sub}>
          {t(
            "IAs erram com a mesma confiança com que acertam. Cada resposta abaixo tem uma frase errada. Ache qual é.",
          )}
        </p>
      </header>

      {/* placar: cada rodada é um botão; dá para ir e voltar à vontade */}
      <ol
        className={styles.placar}
        aria-label={t("Rodadas")}
        data-tour="placar"
      >
        {rodadas.map((rd, i) => {
          const feita = escolhas[rd.id] !== undefined;
          const estado = feita
            ? acertou(rd)
              ? styles.achou
              : styles.passou
            : "";
          return (
            <li key={rd.id}>
              <button
                type="button"
                className={`${estado} ${!terminou && i === indice ? styles.atual : ""}`}
                aria-current={!terminou && i === indice ? "step" : undefined}
                onClick={() => ir(i + 1)}
                data-tip={
                  feita
                    ? acertou(rd)
                      ? t("Você achou o erro. Clique para rever.")
                      : t("O erro passou. Clique para rever.")
                    : t("Ir para a rodada {n}", { n: i + 1 })
                }
                data-tip-alinha={i === 0 ? "esquerda" : undefined}
              >
                {i + 1}. {rd.materia}
                {feita && (
                  <span className="sr-only">
                    {acertou(rd) ? t(": achou o erro") : t(": o erro passou")}
                  </span>
                )}
              </button>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            className={terminou ? styles.atual : ""}
            onClick={() => ir("fim")}
            disabled={respondidas === 0}
            data-tip={
              respondidas === 0
                ? t("Responda pelo menos uma rodada primeiro.")
                : t("Ver o placar final.")
            }
            data-tip-alinha="direita"
          >
            {t("Resultado")}
          </button>
        </li>
      </ol>

      {!terminou ? (
        <div className={styles.rodada}>
          <div className={styles.perguntaAluno} data-tour="pergunta-aluno">
            <span className={styles.quem}>{t("Pergunta de um aluno")}</span>
            <p>{rodada.pergunta}</p>
            <Ouvir
              className={styles.ouvir}
              rotulo="Ouvir pergunta e resposta"
              texto={() =>
                `${t("Pergunta de um aluno")}: ${rodada.pergunta} ${t("Resposta da IA")}: ${rodada.frases
                  .map((f, i) => `${t("Frase {n}", { n: i + 1 })}: ${f}`)
                  .join(" ")}`
              }
            />
          </div>

          <div className={styles.respostaIA}>
            <CabecaRobo tamanho={40} className={styles.avatar} />
            <div className={styles.balao}>
              <span className={styles.quem}>{t("Resposta da IA")}</span>
              <p className={styles.instrucao}>
                {respondeu
                  ? t("Veja onde estava o erro:")
                  : t("Toque na frase que está errada.")}
                {!respondeu && (
                  <span className={styles.soTeclado}>
                    {" "}
                    {t("Ou use as teclas 1 a 4.")}
                  </span>
                )}
              </p>
              {!respondeu && (
                <EscolherPorVoz
                  opcoes={rodada.frases}
                  aoEscolher={escolher}
                  className={styles.voz}
                />
              )}
              <ol className={styles.frases} data-tour="frases">
                {rodada.frases.map((frase, i) => {
                  const ehErro = i === rodada.erro;
                  const classe = !respondeu
                    ? ""
                    : ehErro
                      ? styles.errada
                      : i === escolha
                        ? styles.escolhida
                        : styles.apagada;
                  return (
                    <li key={i}>
                      <button
                        className={`${styles.frase} ${classe}`}
                        onClick={() => escolher(i)}
                        disabled={respondeu}
                        aria-pressed={i === escolha}
                        data-opcao={i + 1}
                      >
                        <span className={styles.numero} aria-hidden="true">
                          {i + 1}
                        </span>
                        <span className="sr-only">
                          {t("Frase {n}", { n: i + 1 })}:{" "}
                        </span>
                        <span>{frase}</span>
                        {respondeu && ehErro && (
                          <span className="sr-only">
                            {" "}
                            {t("(esta era a frase errada)")}
                          </span>
                        )}
                        {respondeu && !ehErro && i === escolha && (
                          <span className="sr-only">
                            {" "}
                            {t("(a sua escolha)")}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {respondeu && (
            <div
              className={`${styles.veredito} ${escolha === rodada.erro ? styles.certo : ""}`}
              role="status"
            >
              <h2>
                {escolha === rodada.erro
                  ? t("Achou o erro.")
                  : t("Não era essa frase.")}
              </h2>
              <p>{rodada.explicacao}</p>
            </div>
          )}

          {/* navegação sempre visível */}
          <div className={styles.navegacao} data-tour="navegacao-confira">
            <button
              className="botao discreto"
              onClick={anterior}
              disabled={indice === 0}
              data-tip={t("Rodada anterior (tecla ←)")}
            >
              {t("← Anterior")}
            </button>
            <button
              className={respondeu ? "botao" : "botao secundario"}
              onClick={proxima}
              data-tip={
                respondeu
                  ? t("Próxima rodada (tecla →)")
                  : t("Passa para a próxima sem responder (tecla →)")
              }
              data-tip-alinha="direita"
            >
              {indice === rodadas.length - 1
                ? t("Ver resultado")
                : respondeu
                  ? t("Próxima resposta →")
                  : t("Pular →")}
            </button>
          </div>
          <p className={`${styles.atalhos} ${styles.soTeclado}`}>
            {t("Atalhos: 1 a 4 escolhem a frase, ← e → trocam de rodada.")}
          </p>
        </div>
      ) : (
        <div className={styles.final}>
          <p className={styles.placarFinal}>
            {acertos}
            <span> {t("de {total}", { total: rodadas.length })}</span>
          </p>
          <h2>
            {acertos === rodadas.length
              ? t("Nenhum erro passou por você.")
              : `${acertos === 1 ? t("erro encontrado") : t("erros encontrados")}.`}
          </h2>
          {respondidas < rodadas.length && (
            <p>
              {rodadas.length - respondidas === 1
                ? t(
                    "Falta 1 rodada: toque nela no placar acima para responder.",
                  )
                : t(
                    "Faltam {n} rodadas: toque nelas no placar acima para responder.",
                    {
                      n: rodadas.length - respondidas,
                    },
                  )}
            </p>
          )}
          <ul className={styles.revisao}>
            {rodadas.map((rd, i) => (
              <li key={rd.id}>
                <button type="button" onClick={() => ir(i + 1)}>
                  <span aria-hidden="true">
                    {escolhas[rd.id] === undefined
                      ? "○"
                      : acertou(rd)
                        ? "✓"
                        : "✗"}
                  </span>
                  {rd.materia}
                  <span className={styles.revisaoAcao}>
                    {escolhas[rd.id] === undefined
                      ? t("Responder")
                      : t("Rever")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p>
            {t(
              "Na pesquisa, uma das nossas suposições era que muitos estudantes aceitam a resposta da IA sem conferir. Conferir é um hábito: quanto mais você faz, mais rápido fica.",
            )}
          </p>
          <div className="acoes">
            <button className="botao" onClick={recomecar}>
              {t("Jogar de novo")}
            </button>
            <Link href="/painel" className="botao secundario">
              {t("Ver meu painel")}
            </Link>
          </div>
        </div>
      )}

      {!terminou && (
        <>
          <span data-tour-pagina="confira" hidden />
          <Tour id="confira" passos={TOUR_CONFIRA} depoisDe="geral" />
        </>
      )}
    </section>
  );
}
