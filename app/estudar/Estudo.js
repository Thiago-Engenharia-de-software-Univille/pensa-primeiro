"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CabecaRobo from "@/components/CabecaRobo";
import Etapas from "@/components/Etapas";
import {
  perguntas as originais,
  buscarPergunta,
  perguntaLivre,
  areaDe,
  perguntaNoIdioma,
} from "@/lib/perguntas";
import { useIdioma, useT } from "@/components/Idioma";
import { NIVEIS, useNivel, suavizarRetorno } from "@/lib/nivel";
import NivelSeletor from "@/components/NivelSeletor";
import Tour from "@/components/Tour";
import { Ditado, Ouvir } from "@/components/BotoesVoz";
import { TOUR_DICAS, TOUR_ESCOLHER, TOUR_ESTUDO } from "@/lib/tours";
import { juntarDitado } from "@/lib/voz";
import { registrar, RESULTADOS } from "@/lib/historico";
import { podeVerificar, verificar } from "@/lib/verificador";
import { conferirComIA } from "@/lib/conferirIA";
import { filtrar, LIMITES } from "@/lib/filtro";
import {
  sugestoesDeEscrita,
  juntarSugestoes,
  aplicarSugestoes,
} from "@/lib/escrita";
import styles from "./estudo.module.css";

const NOMES_DICA = ["Dica 1", "Dica 2", "Explicação"];
const NOMES_DICA_LIVRE = ["Dica 1", "Dica 2", "Dica 3"];
// caracteres para liberar a conferência e a primeira dica
// (em programação a resposta pode ser só "53" ou "3", então basta escrever algo)
const MINIMO_TENTATIVA = 10;
const MATERIAS = [
  "Matemática",
  "Biologia",
  "Português",
  "Física",
  "Química",
  "História",
];
const LINGUAGENS = [
  "HTML",
  "CSS",
  "Python",
  "JavaScript",
  "TypeScript",
  "C",
  "C++",
  "C#",
  "COBOL",
  "Pascal",
  "Assembly",
];
const minimoPara = (pergunta) =>
  pergunta && areaDe(pergunta) === "programacao" ? 1 : MINIMO_TENTATIVA;

const MENSAGEM_FIM = {
  sozinho: "Nenhuma dica usada. Foi tudo seu.",
  dicas: "Você usou {usadas} de {total} dicas e chegou lá por conta própria.",
  resposta:
    "Tudo bem precisar da resposta. Tente outra pergunta e veja se consegue abrir menos dicas.",
  travei:
    "Faz parte. Anote a dúvida e leve para a aula ou para o material da matéria: chegar com a pergunta certa já é meio caminho.",
};

const SESSAO_NOVA = {
  tentativa: "",
  dicas: 0,
  respostaVista: false,
  retorno: null,
  resultado: null,
  escrita: [],
};

// Cada etapa tem o seu endereço, para o "Voltar" (do site, do navegador ou do celular)
// voltar uma etapa de cada vez:
//   /estudar                 → escolher a pergunta
//   /estudar?p=gelo          → escrever a tentativa
//   /estudar?p=gelo&e=dicas  → dicas e resposta
// O que a pessoa já fez em cada pergunta fica guardado em "sessoes": sair e voltar para
// a mesma pergunta continua de onde parou.
export default function Estudo() {
  const router = useRouter();
  const t = useT();
  const idioma = useIdioma();
  const perguntas = originais.map((p) => perguntaNoIdioma(p, idioma));
  const params = useSearchParams();
  const [sessoes, setSessoes] = useState({});
  const [escrevendoLivre, setEscrevendoLivre] = useState(false);
  const [textoLivre, setTextoLivre] = useState("");
  const [avisoLivre, setAvisoLivre] = useState(null);
  const [conferindo, setConferindo] = useState(false);

  // o chat de ajuda pode mandar uma dúvida de estudo para cá: já abre a pergunta livre escrita
  useEffect(() => {
    const preencher = () => {
      let texto = null;
      try {
        texto = sessionStorage.getItem("pensa-primeiro:pergunta-livre");
        sessionStorage.removeItem("pensa-primeiro:pergunta-livre");
      } catch {}
      if (!texto) return;
      setTextoLivre(texto.slice(0, LIMITES.pergunta));
      setEscrevendoLivre(true);
    };
    preencher();
    window.addEventListener("pensa:pergunta-livre", preencher);
    return () => window.removeEventListener("pensa:pergunta-livre", preencher);
  }, []);
  // a explicação das dicas aparece só na primeira vez (guardado no navegador)
  const [explicou, setExplicou] = useState(() => {
    try {
      return localStorage.getItem("pensa-primeiro:explicou-dicas") === "1";
    } catch {
      return false;
    }
  });
  function marcarExplicado() {
    setExplicou(true);
    try {
      localStorage.setItem("pensa-primeiro:explicou-dicas", "1");
    } catch {}
  }
  const nivel = useNivel();
  const ajuda = NIVEIS[nivel];

  const perguntaId = params.get("p");
  const encontrada =
    perguntaId && perguntaId !== "livre" ? buscarPergunta(perguntaId) : null;
  const pergunta =
    perguntaId === "livre"
      ? textoLivre.trim().length >= 10
        ? perguntaLivre(textoLivre.trim())
        : null // recarregou a página: o texto da pergunta livre não fica no endereço
      : encontrada
        ? perguntaNoIdioma(encontrada, idioma)
        : null;

  const sessao = (pergunta && sessoes[pergunta.id]) || SESSAO_NOVA;
  const {
    tentativa,
    dicas: dicasAbertas,
    respostaVista,
    retorno,
    resultado,
    escrita = [],
    ocultas = false,
  } = sessao;
  const etapa = !pergunta
    ? "escolher"
    : resultado
      ? "fim"
      : params.get("e") === "dicas"
        ? "dicas"
        : "tentar";
  const indiceEtapa = { escolher: 0, tentar: 1, dicas: 2, fim: 3 }[etapa];

  function atualizar(mudancas) {
    setSessoes((s) => ({
      ...s,
      [pergunta.id]: { ...(s[pergunta.id] ?? SESSAO_NOVA), ...mudancas },
    }));
  }

  function ir(id, e) {
    const busca = new URLSearchParams();
    if (id) busca.set("p", id);
    if (e) busca.set("e", e);
    router.push(busca.size ? `/estudar?${busca}` : "/estudar");
  }

  function escolher(id) {
    // pergunta já terminada começa de novo; pergunta pela metade continua de onde parou
    if (sessoes[id]?.resultado || id === "livre")
      setSessoes((s) => ({ ...s, [id]: SESSAO_NOVA }));
    setEscrevendoLivre(false);
    ir(id, sessoes[id]?.dicas && !sessoes[id]?.resultado ? "dicas" : null);
  }

  function refazer() {
    setSessoes((s) => ({ ...s, [pergunta.id]: SESSAO_NOVA }));
    ir(pergunta.id, null);
  }

  function estudarOutra() {
    setTextoLivre("");
    // volta para a lista na mesma matéria/linguagem da pergunta
    if (encontrada) {
      const chave = areaDe(encontrada) === "programacao" ? "l" : "m";
      router.push(
        `/estudar?${chave}=${encodeURIComponent(encontrada.materia)}`,
      );
    } else ir(null, null);
  }

  function irParaDicas(mudancas = {}) {
    atualizar(mudancas);
    ir(pergunta.id, "dicas");
  }

  function aplicarEscrita() {
    atualizar({ tentativa: aplicarSugestoes(tentativa, escrita), escrita: [] });
  }

  function mudarTentativa(texto) {
    atualizar({ tentativa: texto, retorno: null }); // a conferência anterior não vale mais
  }

  // Ctrl+Enter (ou Cmd+Enter) dentro da folha também confere
  function atalho(e) {
    if (
      e.key === "Enter" &&
      (e.ctrlKey || e.metaKey) &&
      tentativa.trim().length >= minimoPara(pergunta) &&
      !conferindo
    ) {
      e.preventDefault();
      conferir();
    }
  }

  // Primeiro o verificador local (grátis e instantâneo). Só se ele não confirmar,
  // ou se for pergunta livre, pedimos para a IA conferir: assim a cota gratuita rende.
  async function conferir() {
    const local = podeVerificar(pergunta.id)
      ? suavizarRetorno(verificar(pergunta.id, tentativa, idioma), nivel)
      : null;
    // dicas de escrita só em português (o verificador de escrita é do português)
    const escritaLocal = idioma === "pt" ? sugestoesDeEscrita(tentativa) : [];
    if (local?.status === "certo") {
      atualizar({ escrita: escritaLocal });
      terminar(dicasAbertas === 0 ? "sozinho" : "dicas", {
        ...local,
        fonte: "site",
      });
      return;
    }
    // filtro local: responde na hora e nem chega a gastar a IA
    const barrado = filtrar(tentativa, "tentativa", {
      codigo: areaDe(pergunta) === "programacao",
    });
    if (barrado) {
      atualizar({ retorno: { status: "foco", mensagem: barrado.mensagem } });
      return;
    }
    setConferindo(true);
    const ia = await conferirComIA(pergunta, tentativa, nivel, idioma);
    // pausa curta antes de poder conferir de novo: evita cliques em sequência gastando a cota
    setTimeout(() => setConferindo(false), 1500);
    // sem IA disponível, vale o verificador local (se houver) com o aviso de indisponibilidade
    const r =
      ia.status === "indisponivel" && local
        ? { ...local, aviso: ia.mensagem }
        : ia;
    atualizar({ escrita: juntarSugestoes(escritaLocal, ia.escrita ?? []) });
    if (r.status === "certo")
      terminar(dicasAbertas === 0 ? "sozinho" : "dicas", r);
    else {
      atualizar({ retorno: r });
      // errou na primeira etapa: já mostra o painel de dicas ao lado (todas ainda fechadas;
      // a pessoa abre só se quiser)
      if (etapa === "tentar") ir(pergunta.id, "dicas");
    }
  }

  function terminar(tipo, confirmacao = retorno) {
    atualizar({ resultado: tipo, retorno: confirmacao });
    registrar({
      perguntaId: pergunta.id,
      materia: (encontrada ?? pergunta).materia, // guarda o nome em português (o painel traduz)
      dicas: dicasAbertas,
      resultado: tipo,
      nivel,
    });
  }

  if (etapa === "escolher") {
    // chips: uma matéria (m) e uma linguagem (l) por vez; o endereço guarda a escolha
    const materia = MATERIAS.includes(params.get("m"))
      ? params.get("m")
      : MATERIAS[0];
    const trocar = (chave, valor) => {
      const busca = new URLSearchParams(params.toString());
      busca.delete("p");
      busca.delete("e");
      busca.set(chave, valor);
      router.replace(`/estudar?${busca}`, { scroll: false });
    };
    // filtra pelo nome original (em português), que não muda com o idioma
    const daMateria = (m) =>
      originais
        .filter((p) => p.materia === m)
        .map((p) => perguntaNoIdioma(p, idioma));
    const linguagem = LINGUAGENS.includes(params.get("l"))
      ? params.get("l")
      : LINGUAGENS[0];
    const cartao = (p) => {
      const s = sessoes[p.id];
      const andamento = s?.resultado
        ? t("Feita · refazer")
        : s?.tentativa
          ? t("Continuar de onde parou")
          : null;
      return (
        <li key={p.id}>
          <button
            className={`opcao ${styles.opcao}`}
            onClick={() => escolher(p.id)}
          >
            <span className={styles.materia}>
              {t(p.materia)}
              {andamento && (
                <span className={styles.andamento}>{andamento}</span>
              )}
            </span>
            <span className={styles.enunciadoOpcao}>
              {p.enunciado}
              {p.codigo && (
                <code className={styles.codigoMini}>
                  {p.codigo.split("\n")[0]}
                </code>
              )}
            </span>
          </button>
        </li>
      );
    };
    return (
      <section className={styles.tela}>
        <Etapas atual={0} />
        <h1 className={styles.titulo}>{t("O que você quer estudar?")}</h1>
        <p className={styles.nota}>
          {t(
            "As dicas foram escritas por Thiago W. para simular a IA. A conferência das respostas usa a IA de verdade.",
          )}
        </p>
        <div data-ajuda="nivel">
          <NivelSeletor />
        </div>
        <ul className={styles.opcoes}>
          <li>
            <h2 className={styles.grupo} data-ajuda="escola">
              {t("Matérias da escola")}
            </h2>
          </li>
          <li>
            <div
              className={styles.linguagens}
              role="radiogroup"
              aria-label={t("Matéria")}
            >
              {MATERIAS.map((m) => {
                const lista = daMateria(m);
                const feitas = lista.filter(
                  (p) => sessoes[p.id]?.resultado,
                ).length;
                return (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={materia === m}
                    onClick={() => trocar("m", m)}
                  >
                    {t(m)}
                    <small>
                      {feitas ? `${feitas}/${lista.length}` : lista.length}
                    </small>
                  </button>
                );
              })}
            </div>
          </li>
          {daMateria(materia).map(cartao)}
          <li>
            <h2 className={styles.grupo} data-ajuda="programacao">
              {t("Programação")}
            </h2>
            {/* 11 linguagens com 5 perguntas cada: mostra uma linguagem por vez */}
            <div
              className={styles.linguagens}
              role="radiogroup"
              aria-label={t("Linguagem")}
            >
              {LINGUAGENS.map((l) => {
                const daLinguagem = perguntas.filter((p) => p.materia === l);
                const feitas = daLinguagem.filter(
                  (p) => sessoes[p.id]?.resultado,
                ).length;
                return (
                  <button
                    key={l}
                    type="button"
                    role="radio"
                    aria-checked={linguagem === l}
                    onClick={() => trocar("l", l)}
                  >
                    {l}
                    <small>
                      {feitas
                        ? `${feitas}/${daLinguagem.length}`
                        : daLinguagem.length}
                    </small>
                  </button>
                );
              })}
            </div>
          </li>
          {perguntas.filter((p) => p.materia === linguagem).map(cartao)}
          <li className={styles.livre}>
            <h2 className={styles.grupo} data-ajuda="livre">
              {t("Outra dúvida")}
            </h2>
            {!(escrevendoLivre || perguntaId === "livre") ? (
              <button
                className={`opcao ${styles.opcao}`}
                onClick={() => setEscrevendoLivre(true)}
              >
                <span className={styles.materia}>{t("Sua pergunta")}</span>
                <span className={styles.enunciadoOpcao}>
                  {t("Tenho uma dúvida que não está aqui")}
                </span>
              </button>
            ) : (
              <form
                className={styles.formLivre}
                onSubmit={(e) => {
                  e.preventDefault();
                  const barrado = filtrar(textoLivre, "pergunta");
                  setAvisoLivre(barrado ? t(barrado.mensagem) : null);
                  if (!barrado) escolher("livre");
                }}
              >
                <label htmlFor="livre" className={styles.rotuloFolha}>
                  {t("Qual é a sua pergunta?")}
                  <span className={styles.nota}>
                    {t(
                      "As dicas para perguntas livres são de método: ensinam o caminho, não o conteúdo. A IA confere a sua resposta.",
                    )}
                  </span>
                </label>
                <textarea
                  id="livre"
                  className={styles.campoLivre}
                  value={textoLivre}
                  onChange={(e) => setTextoLivre(e.target.value)}
                  placeholder={t("Ex.: Como calcular a área de um triângulo?")}
                  autoFocus
                />
                <Ditado
                  campo="a sua pergunta"
                  rotulo="Falar a pergunta"
                  aoTexto={(fala) =>
                    setTextoLivre(juntarDitado(textoLivre, fala))
                  }
                  aoEnviar={() =>
                    document.getElementById("livre")?.form?.requestSubmit()
                  }
                  aoApagar={() => setTextoLivre("")}
                />
                {avisoLivre && (
                  <p
                    className={`${styles.retorno} ${styles.foco}`}
                    role="status"
                  >
                    {avisoLivre}
                  </p>
                )}
                <div className="acoes">
                  <button
                    className="botao"
                    disabled={textoLivre.trim().length < 10}
                  >
                    {t("Continuar")}
                  </button>
                  <button
                    type="button"
                    className="botao discreto"
                    onClick={() =>
                      perguntaId === "livre"
                        ? ir(null, null)
                        : setEscrevendoLivre(false)
                    }
                  >
                    {t("Cancelar")}
                  </button>
                </div>
              </form>
            )}
          </li>
        </ul>
        <span data-tour-pagina="escolher" hidden />
        <Tour id="escolher" passos={TOUR_ESCOLHER} depoisDe="geral" />
      </section>
    );
  }

  const semResposta = pergunta.resposta === null;
  const nomes = (semResposta ? NOMES_DICA_LIVRE : NOMES_DICA).map((n) => t(n));

  const tentativaValida = tentativa.trim().length >= minimoPara(pergunta);
  // o nível de ajuda decide quantas dicas existem e quando a resposta pode ser aberta
  const dicas = semResposta
    ? pergunta.dicas
    : pergunta.dicas.slice(0, ajuda.dicasMaximas);
  const todasAbertas = dicasAbertas >= dicas.length;
  const respostaLiberada =
    dicasAbertas >= Math.min(ajuda.respostaDepoisDe, dicas.length);
  const terminou = etapa === "fim";
  const dicasVisiveis = terminou ? dicas.length : dicasAbertas; // no fim, dá para rever tudo
  const respostaAberta = respostaVista || terminou;

  return (
    <section className={styles.tela}>
      <div className={styles.barraTopo}>
        <Etapas
          atual={indiceEtapa}
          aoClicar={(i) =>
            i === 0
              ? estudarOutra()
              : i === 1
                ? ir(pergunta.id, null)
                : ir(pergunta.id, "dicas")
          }
          liberadas={
            etapa === "fim" ? 1 : dicasAbertas > 0 || etapa === "dicas" ? 3 : 2
          }
        />
        <div className={styles.topoDireita}>
          {etapa !== "fim" && (
            <div data-tour="nivel">
              <NivelSeletor compacto />
            </div>
          )}
          {etapa !== "fim" && (
            <button
              className="botao discreto"
              onClick={estudarOutra}
              data-tip={t(
                "Volta para a lista. O que você escreveu fica guardado.",
              )}
              data-tip-alinha="direita"
            >
              {t("Trocar de pergunta")}
            </button>
          )}
        </div>
      </div>

      <div className={styles.pergunta} data-tour="enunciado">
        <span className={styles.materia}>{t(pergunta.materia)}</span>
        <h1 className={styles.enunciado}>{pergunta.enunciado}</h1>
        <Ouvir
          className={styles.ouvir}
          rotulo="Ouvir a pergunta"
          texto={() =>
            [
              pergunta.enunciado,
              pergunta.codigo && t("Com o código mostrado na tela."),
            ]
              .filter(Boolean)
              .join(" ")
          }
        />
        {pergunta.codigo && (
          <pre className={styles.codigo}>
            <code>{pergunta.codigo}</code>
          </pre>
        )}
      </div>

      {terminou && (
        <Veredito
          escrita={escrita}
          resultado={resultado}
          retorno={retorno}
          mensagemFim={
            resultado === "dicas"
              ? t(MENSAGEM_FIM.dicas, {
                  usadas: dicasAbertas,
                  total: dicas.length,
                })
              : t(MENSAGEM_FIM[resultado])
          }
          acoes={
            <div className="acoes">
              <button className="botao" onClick={estudarOutra}>
                {t("Estudar outra pergunta")}
              </button>
              <button
                className="botao secundario"
                onClick={refazer}
                data-tip={t(
                  "Começa esta pergunta do zero. O resultado de agora continua no painel.",
                )}
              >
                {t("Refazer esta")}
              </button>
              <Link href="/painel" className="botao secundario">
                {t("Ver meu painel")}
              </Link>
            </div>
          }
        />
      )}

      {etapa === "tentar" && (
        <div className={styles.blocoTentativa}>
          <label htmlFor="tentativa" className={styles.rotuloFolha}>
            {t("Qual a sua tentativa?")}
            <span className={styles.nota}>
              {t(
                "Escreva o que você acha, mesmo sem certeza. Errar aqui faz parte.",
              )}
            </span>
          </label>
          <textarea
            id="tentativa"
            className={styles.folha}
            value={tentativa}
            onChange={(e) => mudarTentativa(e.target.value)}
            onKeyDown={atalho}
            maxLength={LIMITES.tentativa}
            placeholder={t("Eu acho que…")}
            autoFocus
            data-tour="tentativa"
          />
          <Ditado
            campo="a sua tentativa"
            rotulo="Falar a resposta"
            aoTexto={(fala) => mudarTentativa(juntarDitado(tentativa, fala))}
            aoEnviar={() => tentativaValida && !conferindo && conferir()}
            aoApagar={() => mudarTentativa("")}
          />
          <div className="acoes">
            <button
              className="botao"
              data-tour="conferir"
              disabled={!tentativaValida || conferindo}
              onClick={conferir}
              data-tip={
                tentativaValida
                  ? t(
                      "Confere a sua tentativa. Primeiro o verificador do site; se precisar, a IA.",
                    )
                  : t("Escreva a sua tentativa primeiro.")
              }
              data-tip-alinha="esquerda"
            >
              {conferindo ? t("Conferindo…") : t("Conferir minha resposta")}
            </button>
            <button
              className="botao secundario"
              data-tour="dica"
              disabled={(!tentativaValida && dicasAbertas === 0) || conferindo}
              onClick={() => irParaDicas()}
              data-tip={t(
                "Mostra o painel de dicas ao lado. Elas continuam fechadas até você pedir.",
              )}
            >
              {dicasAbertas > 0
                ? t("Voltar às dicas")
                : t("Pedir a primeira dica")}
            </button>
            {dicasAbertas === 0 && (
              <button
                className="botao discreto"
                onClick={() =>
                  irParaDicas({
                    tentativa:
                      tentativa.trim() || t("Não sei por onde começar."),
                  })
                }
                data-tip={t(
                  "Vai para as dicas mesmo sem tentativa. Tudo bem começar por aqui.",
                )}
              >
                {t("Não sei por onde começar")}
              </button>
            )}
            {retorno && retorno.status !== "certo" && (
              <button
                className="botao discreto"
                onClick={() => terminar("sozinho")}
                data-tip={t(
                  "Use se a conferência se enganou. A pergunta fica marcada como resolvida.",
                )}
              >
                {t("Acho que acertei")}
              </button>
            )}
          </div>
          {!tentativaValida && tentativa.length > 0 ? (
            <p className={styles.nota}>
              {t("Escreva um pouco mais para liberar a conferência e a dica.")}
            </p>
          ) : (
            <p className={`${styles.nota} ${styles.soTeclado}`}>
              {t("Dica: Ctrl+Enter também confere.")}
            </p>
          )}
          <Retorno retorno={retorno} />
          <Escrita
            sugestoes={escrita}
            aoAplicar={aplicarEscrita}
            aoDispensar={() => atualizar({ escrita: [] })}
          />
        </div>
      )}

      {etapa !== "tentar" && (
        <div className={styles.mesa}>
          <div className={styles.colunaTentativa}>
            <label htmlFor="tentativa" className={styles.rotuloFolha}>
              {terminou ? t("O que você escreveu") : t("Sua tentativa")}
              {etapa === "dicas" && (
                <span className={styles.nota}>
                  {t("Dá para ir corrigindo enquanto lê as dicas.")}
                </span>
              )}
            </label>
            <textarea
              id="tentativa"
              className={styles.folha}
              value={tentativa}
              onChange={(e) => mudarTentativa(e.target.value)}
              onKeyDown={atalho}
              maxLength={LIMITES.tentativa}
              readOnly={etapa === "fim"}
              data-tour="tentativa"
            />
            {etapa === "dicas" && (
              <Ditado
                campo="a sua tentativa"
                rotulo="Falar a resposta"
                aoTexto={(fala) =>
                  mudarTentativa(juntarDitado(tentativa, fala))
                }
                aoEnviar={() => !respostaVista && !conferindo && conferir()}
                aoApagar={() => mudarTentativa("")}
              />
            )}
            {etapa === "dicas" && (
              <div className="acoes">
                {!respostaVista ? (
                  <>
                    <button
                      className="botao"
                      disabled={conferindo}
                      onClick={conferir}
                      data-tip={t("Confere a sua tentativa de novo.")}
                      data-tip-alinha="esquerda"
                    >
                      {conferindo
                        ? t("Conferindo…")
                        : t("Conferir minha resposta")}
                    </button>
                    {retorno && retorno.status !== "certo" && (
                      <button
                        className="botao discreto"
                        onClick={() =>
                          terminar(dicasAbertas === 0 ? "sozinho" : "dicas")
                        }
                        data-tip={t(
                          "Use se a conferência se enganou. A pergunta fica marcada como resolvida.",
                        )}
                      >
                        {t("Acho que acertei")}
                      </button>
                    )}
                    {semResposta && todasAbertas && (
                      <button
                        className="botao discreto"
                        onClick={() => terminar("travei")}
                        data-tip={t(
                          "Termina a pergunta sem resolver. Leve a dúvida para a aula.",
                        )}
                      >
                        {t("Ainda não consegui")}
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    className="botao"
                    onClick={() => terminar("resposta")}
                    data-tip={t(
                      "Termina a pergunta. Fica registrado que você precisou da resposta.",
                    )}
                  >
                    {t("Entendi, terminar")}
                  </button>
                )}
              </div>
            )}
            {etapa === "dicas" && <Retorno retorno={retorno} />}
            {etapa === "dicas" && (
              <>
                <span data-tour-pagina="dicas" hidden />
                <Tour id="dicas" passos={TOUR_DICAS} depoisDe="estudo" />
              </>
            )}
            {etapa === "dicas" && (
              <Escrita
                sugestoes={escrita}
                aoAplicar={aplicarEscrita}
                aoDispensar={() => atualizar({ escrita: [] })}
              />
            )}
          </div>

          <div className={styles.conversa}>
            {etapa === "dicas" && !explicou && (
              <div className={styles.explicacao} role="note">
                <p>
                  <strong>
                    {retorno && retorno.status !== "certo"
                      ? t("Ainda não foi dessa vez, e tudo bem.")
                      : t("Aqui ficam as dicas.")}
                  </strong>{" "}
                  {retorno &&
                    retorno.status !== "certo" &&
                    `${t("Por isso as dicas apareceram aqui do lado.")} `}
                  {t(
                    "Elas começam fechadas e só abrem quando você pedir, uma de cada vez. A resposta fica lacrada até o fim. Dá para ocultar as dicas de novo quando quiser, e o seu painel mostra quantas você usou.",
                  )}
                </p>
                <button
                  type="button"
                  className={styles.escritaBotao}
                  onClick={marcarExplicado}
                >
                  {t("Entendi")}
                </button>
              </div>
            )}
            <ol className={styles.dicas} aria-live="polite" data-ler="dicas">
              {dicas.map((texto, i) =>
                i < dicasVisiveis && ocultas && !terminou ? (
                  <li key={i}>
                    <button
                      type="button"
                      className={`${styles.dicaFechada} ${styles.dicaOculta}`}
                      onClick={() => atualizar({ ocultas: false })}
                    >
                      {t("{nome} oculta · mostrar", { nome: nomes[i] })}
                    </button>
                  </li>
                ) : i < dicasVisiveis ? (
                  <li key={i} className={styles.dica}>
                    <CabecaRobo tamanho={36} className={styles.avatar} />
                    <div className={styles.balao}>
                      <span className={styles.nomeDica}>{nomes[i]}</span>
                      <p>{t(texto)}</p>
                    </div>
                  </li>
                ) : (
                  <li key={i} className={styles.dicaFechada}>
                    {t("{nome} ainda fechada", { nome: nomes[i] })}
                  </li>
                ),
              )}
            </ol>

            {semResposta ? (
              <p className={styles.dicaFechada}>
                {t(
                  "Pergunta livre não tem resposta pronta neste protótipo. Confira o que você chegou com o material da aula ou com o professor.",
                )}
              </p>
            ) : (
              <div
                className={`${styles.resposta} ${respostaAberta ? styles.aberta : ""}`}
                data-tour="resposta"
              >
                <span className={styles.nomeDica}>{t("Resposta")}</span>
                <p aria-hidden={!respostaAberta}>
                  {respostaAberta
                    ? pergunta.resposta
                    : t("A resposta fica aqui até o final.")}
                </p>
                {!respostaAberta && (
                  <button
                    className={styles.lacre}
                    disabled={!respostaLiberada || etapa === "fim"}
                    onClick={() => atualizar({ respostaVista: true })}
                    data-tip={
                      respostaLiberada
                        ? t(
                            "Abre a resposta. Fica registrado que você precisou dela.",
                          )
                        : ajuda.respostaDepoisDe === 1
                          ? t("Abre depois da primeira dica.")
                          : t("Abre depois que você abrir as dicas.")
                    }
                    data-tip-alinha="direita"
                  >
                    {respostaLiberada ? t("Abrir resposta") : t("Lacrada")}
                  </button>
                )}
              </div>
            )}

            {etapa === "dicas" && (
              <div className={styles.controles}>
                <p>
                  {retorno && retorno.status !== "certo"
                    ? dicasAbertas < dicas.length
                      ? t(
                          "Corrija a tentativa e confira de novo. Se quiser uma ajuda, abra uma dica.",
                        )
                      : t("Corrija a tentativa e confira de novo.")
                    : dicasAbertas === 0
                      ? t("Quer uma dica? Ela abre só quando você pedir.")
                      : t("Leu a dica? Corrija a tentativa e confira.")}
                </p>
                <div className="acoes">
                  {!todasAbertas && (
                    <button
                      className="botao secundario"
                      onClick={() =>
                        atualizar({ dicas: dicasAbertas + 1, ocultas: false })
                      }
                      data-tip={t(
                        "Mostra a próxima dica. O painel conta quantas você usou.",
                      )}
                      data-tour="abrir-dica"
                    >
                      {t("Abrir {nome}", {
                        nome: nomes[dicasAbertas].toLowerCase(),
                      })}
                    </button>
                  )}
                  {dicasAbertas > 0 && (
                    <button
                      className="botao discreto"
                      onClick={() => atualizar({ ocultas: !ocultas })}
                      data-tip={
                        ocultas
                          ? t("Mostra de novo as dicas que você já abriu.")
                          : t(
                              "Esconde as dicas abertas para você tentar sem olhar.",
                            )
                      }
                    >
                      {ocultas ? t("Mostrar dicas") : t("Ocultar dicas")}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {etapa === "tentar" && (
        <>
          <span data-tour-pagina="estudo" hidden />
          <Tour id="estudo" passos={TOUR_ESTUDO} depoisDe="geral" />
        </>
      )}
    </section>
  );
}

// Caixa com o resultado da conferência, logo abaixo da tentativa.
const TITULOS = {
  quase: "Quase lá.",
  errado: "Ainda não bate.",
  indisponivel: "Sem conferência agora.",
  foco: "Só um detalhe.",
};

function Retorno({ retorno }) {
  const t = useT();
  if (!retorno || retorno.status === "certo") return null;
  return (
    <div
      className={`${styles.retorno} ${styles[retorno.status]}`}
      role="status"
    >
      <p>
        <strong>{t(TITULOS[retorno.status])}</strong> {t(retorno.mensagem)}
      </p>
      {retorno.fonte === "ia" && (
        <p className={styles.fonteRetorno}>{t("Conferido pela IA (Gemini)")}</p>
      )}
      {retorno.aviso && (
        <p className={styles.fonteRetorno}>
          {t(retorno.aviso)} {t("Conferido pelo verificador do site.")}
        </p>
      )}
      {retorno.status === "indisponivel" && (
        <p className={styles.fonteRetorno}>
          {t(
            "Use as dicas e, se achar que acertou, marque “Acho que acertei”.",
          )}
        </p>
      )}
    </div>
  );
}

// Resultado da pergunta: o que aconteceu e QUEM conferiu, sem deixar dúvida.
function Veredito({ resultado, retorno, mensagemFim, acoes, escrita }) {
  const t = useT();
  const confirmado = retorno?.status === "certo";
  let selo;
  if (confirmado && retorno.fonte === "ia")
    selo = "Resposta conferida pela IA (Gemini): está certa.";
  else if (confirmado)
    selo = "Resposta conferida pelo verificador do site: está certa.";
  else if (resultado === "resposta")
    selo = "Você abriu a resposta. Compare com o que escreveu, logo abaixo.";
  else if (resultado === "travei")
    selo =
      "Pergunta livre sem resposta pronta: confira com o material da aula.";
  else
    selo =
      "Você marcou como resolvida, mas a conferência não confirmou. Compare com a resposta abaixo.";

  return (
    <div
      className={`${styles.veredito} ${confirmado ? styles.vereditoCerto : ""}`}
      role="status"
    >
      <p className={styles.selo}>
        <span aria-hidden="true">{confirmado ? "✓" : "•"}</span> {t(selo)}
      </p>
      <h2>{t(RESULTADOS[resultado])}</h2>
      {confirmado && <p className={styles.porque}>{t(retorno.mensagem)}</p>}
      <Escrita sugestoes={escrita} />
      <p>{mensagemFim}</p>
      {acoes}
    </div>
  );
}

// Dicas de escrita: discretas, gentis e opcionais. Aparecem só depois de conferir.
function Escrita({ sugestoes, aoAplicar, aoDispensar }) {
  const t = useT();
  if (!sugestoes?.length) return null;
  return (
    <div className={styles.escrita}>
      <p>
        <span aria-hidden="true">✎ </span>
        {sugestoes.length === 1
          ? t("Uma dica de escrita, se quiser: ")
          : t("Umas dicas de escrita, se quiser: ")}
        {sugestoes.map((s, i) => (
          <span key={s.de}>
            {i > 0 && ", "}
            <span className={styles.de}>{s.de}</span> →{" "}
            <strong>{s.para}</strong>
          </span>
        ))}
        .
      </p>
      {aoAplicar && (
        <div className={styles.escritaAcoes}>
          <button
            type="button"
            className={styles.escritaBotao}
            onClick={aoAplicar}
          >
            {t("Corrigir para mim")}
          </button>
          <button
            type="button"
            className={styles.escritaBotao}
            onClick={aoDispensar}
          >
            {t("Deixar assim")}
          </button>
        </div>
      )}
    </div>
  );
}
