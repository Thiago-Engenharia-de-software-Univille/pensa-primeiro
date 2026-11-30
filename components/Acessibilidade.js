"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  aplicar,
  ATALHOS_RITMO,
  formatarRitmo,
  mudarPreferencia,
  RITMO_MAX,
  RITMO_MIN,
  TAMANHOS,
  TEMAS,
  usePreferencias,
  trocarTema,
} from "@/lib/acessibilidade";
import { useIdioma, useT, TrocaIdioma } from "./Idioma";
import {
  assinarPiper,
  ehPiper,
  idPiper,
  lerEstadoPiper,
  PREFIXO,
  prepararPiper,
  VOZES_PIPER,
  doIdioma,
} from "@/lib/piper";
import {
  calar,
  estaFalando,
  falar,
  lerPagina,
  limiteDaVoz,
  tentarPiperDeNovo,
  suportaFalar,
  vozParaIdioma,
  vozParaVelocidade,
  suportaOuvir,
  vozesDoIdioma,
  vozNatural,
} from "@/lib/voz";
import { COMANDOS } from "./ComandosVoz";
import Lista from "./Lista";

const nada = () => () => {};

// lista de vozes do navegador (chega aos poucos: o Chrome avisa com "voiceschanged")
let vozesCache = [];
let vozesChave = "";
function lerVozes() {
  const vozes = vozesDoIdioma();
  const chave = vozes.map((v) => v.name).join("|");
  if (chave !== vozesChave) {
    vozesChave = chave;
    vozesCache = vozes;
  }
  return vozesCache;
}
function assinarVozes(avisar) {
  if (!suportaFalar()) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", avisar);
  return () =>
    window.speechSynthesis.removeEventListener("voiceschanged", avisar);
}
const SEM_VOZES = [];

const TESTE =
  "Oi! Eu sou o Parafuso. É com esta voz que eu vou ler o site para você. Bora estudar?";

const ATALHOS = [
  ["Tab / Shift+Tab", "anda pelos botões e links"],
  ["Enter ou Espaço", "aperta o botão"],
  ["Ctrl+Enter", "confere a tentativa"],
  ["1 a 4, ← →", "respondem no Confira a IA"],
  ["Esc", "para a leitura, fecha este painel e o tour"],
];

function Interruptor({
  tour,
  ligado,
  aoMudar,
  children,
  desativado = false,
  descricao,
}) {
  const id = useId();
  return (
    <div className="a11y-linha" data-tour={tour}>
      <span className="a11y-nome" id={`${id}-nome`}>
        {children}
        {descricao && <span className="a11y-desc">{descricao}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        aria-labelledby={`${id}-nome`}
        className="interruptor"
        disabled={desativado}
        onClick={() => aoMudar(!ligado)}
      >
        <span className="interruptor-bolinha" aria-hidden="true" />
      </button>
    </div>
  );
}

// Botão "Acessibilidade" no topo + painel com as opções. Também deixa as dicas dos
// botões (data-tip) disponíveis para o leitor de tela, como descrição.
export default function Acessibilidade() {
  const prefs = usePreferencias();
  const t = useT();
  const idioma = useIdioma();
  const [aberto, setAberto] = useState(false);
  const [lendo, setLendo] = useState(false);
  const [aviso, setAviso] = useState(null);
  const ouve = useSyncExternalStore(nada, suportaOuvir, () => true);
  const fala = useSyncExternalStore(nada, suportaFalar, () => true);
  const vozes = useSyncExternalStore(assinarVozes, lerVozes, () => SEM_VOZES);
  const piper = useSyncExternalStore(
    assinarPiper,
    lerEstadoPiper,
    lerEstadoPiper,
  );
  // a voz neural escolhida só vale no idioma dela
  const vozPiper =
    ehPiper(prefs.vozNome) && doIdioma(idPiper(prefs.vozNome), idioma)
      ? idPiper(prefs.vozNome)
      : null;

  // voz neural escolhida antes: já vai abrindo (do cache) para a primeira fala não demorar
  useEffect(() => {
    if (vozPiper) prepararPiper(vozPiper);
  }, [vozPiper]);

  // trocou o idioma com uma voz neural: passa para a do idioma novo (e baixa ela)
  useEffect(() => {
    vozParaIdioma(idioma);
  }, [idioma]);
  const botaoRef = useRef(null);
  const abertoPeloTour = useRef(false);
  const painelRef = useRef(null);
  const tituloId = useId();

  // aplica as preferências guardadas (o script do <head> já fez isso antes de pintar)
  useEffect(() => aplicar(prefs), [prefs]);

  // dica do botão (data-tip) vira descrição acessível. O texto visual do ::after é
  // escondido do leitor no CSS, senão ele entraria no nome do botão.
  useEffect(() => {
    const copiar = () => {
      document.querySelectorAll("[data-tip]").forEach((el) => {
        if (el.getAttribute("aria-description") !== el.dataset.tip)
          el.setAttribute("aria-description", el.dataset.tip);
      });
    };
    copiar();
    const obs = new MutationObserver(copiar);
    obs.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-tip"],
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const parar = (e) => {
      if (e.key === "Escape" && estaFalando()) calar();
    };
    document.addEventListener("keydown", parar);
    return () => document.removeEventListener("keydown", parar);
  }, []);

  useEffect(() => {
    const pedido = (e) => e.detail?.abrir && setAberto(true);
    // o tour abre o painel para mostrar cada opção (e fecha quando sai dele)
    const passoDoTour = (e) => {
      if (e.detail?.alvo === "acessibilidade") {
        abertoPeloTour.current = true;
        setAberto(true);
      } else if (abertoPeloTour.current) {
        abertoPeloTour.current = false;
        setAberto(false);
      }
    };
    const fimDoTour = () => {
      if (abertoPeloTour.current) {
        abertoPeloTour.current = false;
        setAberto(false);
      }
    };
    window.addEventListener("pensa:abrir", passoDoTour);
    window.addEventListener("pensa:tour-fim", fimDoTour);
    const avisoVoz = (e) => {
      setAviso(e.detail);
      setAberto(true);
    };
    const fim = () => setLendo(false);
    window.addEventListener("pensa:acessibilidade", pedido);
    window.addEventListener("pensa:aviso-voz", avisoVoz);
    window.addEventListener("pensa:fala-fim", fim);
    return () => {
      window.removeEventListener("pensa:acessibilidade", pedido);
      window.removeEventListener("pensa:abrir", passoDoTour);
      window.removeEventListener("pensa:tour-fim", fimDoTour);
      window.removeEventListener("pensa:aviso-voz", avisoVoz);
      window.removeEventListener("pensa:fala-fim", fim);
    };
  }, []);

  // aberto: Esc fecha e devolve o foco; clicar fora fecha
  useEffect(() => {
    if (!aberto) return;
    // com o tour aberto, o foco fica no balão do Parafuso
    if (!document.querySelector(".tour-balao"))
      painelRef.current
        ?.querySelector("button, [href]")
        ?.focus({ preventScroll: true });
    const tecla = (e) => {
      // Esc dentro da lista de vozes fecha só a lista
      if (
        e.key === "Escape" &&
        !document.querySelector(".tour-balao") &&
        !e.target.closest?.("[role='listbox']")
      ) {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    const fora = (e) => {
      if (e.target.closest?.(".tour")) return; // clique no balão do tour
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

  function ouvirPagina() {
    if (lendo) {
      calar();
      return;
    }
    setAberto(false); // o painel sai da frente para o destaque aparecer
    lerPagina();
    setLendo(true);
  }

  // velocidade: ao soltar o controle, uma frase curta mostra como ficou
  const amostra = useRef(null);
  function mudarRitmo(valor, comAmostra = true) {
    const r = Math.min(Math.max(Number(valor), RITMO_MIN), RITMO_MAX);
    mudarPreferencia("ritmo", r);
    vozParaVelocidade(r); // fora do 1×: já baixa a voz neural do idioma
    if (!comAmostra) return;
    clearTimeout(amostra.current);
    amostra.current = setTimeout(
      () =>
        falar(
          t("Lendo nesta velocidade: {v} vezes.", {
            v: formatarRitmo(r).replace("×", ""),
          }),
        ),
      350,
    );
  }

  function chamarTour() {
    setAberto(false);
    const pagina =
      document.querySelector("[data-tour-pagina]")?.dataset.tourPagina ??
      "geral";
    window.dispatchEvent(
      new CustomEvent("pensa:tour", { detail: { id: pagina } }),
    );
  }

  return (
    <div className="a11y">
      <button
        ref={botaoRef}
        type="button"
        className="a11y-botao"
        aria-expanded={aberto}
        aria-controls="painel-acessibilidade"
        onClick={() => setAberto(!aberto)}
        data-tour="acessibilidade"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
          <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5l-3.5 6M12 14.5l3.5 6" />
        </svg>
        <span className="a11y-botao-texto">{t("Acessibilidade")}</span>
        {prefs.voz && (
          <>
            <span className="a11y-ponto" aria-hidden="true" />
            <span className="sr-only">{t("(voz ligada)")}</span>
          </>
        )}
      </button>

      {aberto && (
        <div
          ref={painelRef}
          id="painel-acessibilidade"
          className="a11y-painel"
          role="region"
          aria-labelledby={tituloId}
        >
          <h2 id={tituloId} className="a11y-titulo">
            {t("Acessibilidade")}
          </h2>

          {aviso && (
            <p className="a11y-aviso" role="alert">
              {aviso}
            </p>
          )}

          <Interruptor
            tour="a11y-comandos"
            ligado={prefs.voz}
            aoMudar={(v) => {
              setAviso(null);
              mudarPreferencia("voz", v);
              if (v && !prefs.narrar) mudarPreferencia("narrar", true);
            }}
            desativado={!ouve}
            descricao={
              ouve
                ? t(
                    "Fale o nome de um botão e ele é apertado. Usa o reconhecimento de voz do Google, no navegador.",
                  )
                : t("Este navegador não reconhece voz. Use o Chrome ou o Edge.")
            }
          >
            {t("Comandos de voz")}
          </Interruptor>

          {prefs.voz && (
            <details className="a11y-lista" open>
              <summary>{t("O que dá para falar")}</summary>
              <dl>
                {COMANDOS.map(([dizer, faz]) => (
                  <div key={dizer}>
                    <dt>{t(dizer)}</dt>
                    <dd>{t(faz)}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}

          {fala && (
            <>
              <Interruptor
                tour="a11y-narrar"
                ligado={prefs.narrar}
                aoMudar={(v) => {
                  if (!v) calar();
                  mudarPreferencia("narrar", v);
                }}
                descricao={t(
                  "Fala sozinho o que aparece: página nova, retorno da conferência, dicas e o tour.",
                )}
              >
                {t("Narrar tudo em voz alta")}
              </Interruptor>

              <Interruptor
                tour="a11y-mouse"
                ligado={prefs.lerAoPassar}
                aoMudar={(v) => {
                  if (!v) calar();
                  mudarPreferencia("lerAoPassar", v);
                }}
                descricao={t(
                  "Fala o que está embaixo do mouse e o que recebe o foco do Tab: nome, tipo e estado.",
                )}
              >
                {t("Ler ao passar o mouse")}
              </Interruptor>

              <div data-tour="a11y-ouvir" className="a11y-linha">
                <span className="a11y-nome">
                  {t("Ouvir a página inteira")}
                  <span className="a11y-desc">
                    {t("Lê do começo ao fim, destacando o trecho. Esc para.")}
                  </span>
                </span>
                <button
                  type="button"
                  className="botao secundario a11y-acao"
                  onClick={ouvirPagina}
                >
                  {lendo ? t("Parar") : t("Ouvir")}
                </button>
              </div>

              <div data-tour="a11y-voz" className="a11y-linha a11y-coluna">
                <span className="a11y-nome">
                  <span id={`${tituloId}-voz`}>{t("Voz")}</span>
                  <span className="a11y-desc">
                    {t(
                      "As vozes do Pensa Primeiro são neurais, soam como gente e chegam a 5×. Na primeira vez baixam uns 90 MB (depois ficam guardadas neste navegador). As do navegador não baixam nada.",
                    )}
                  </span>
                </span>
                <div className="a11y-voz">
                  <Lista
                    rotuloId={`${tituloId}-voz`}
                    valor={
                      vozPiper || !ehPiper(prefs.vozNome) ? prefs.vozNome : ""
                    }
                    aoMudar={(v) => {
                      calar();
                      if (ehPiper(v)) tentarPiperDeNovo();
                      mudarPreferencia("vozNome", v);
                    }}
                    grupos={[
                      {
                        titulo: t("Vozes do Pensa Primeiro (neurais)"),
                        opcoes: VOZES_PIPER[idioma].map((v, i) => ({
                          valor: PREFIXO + v.id,
                          rotulo: v.nome,
                          detalhe: i === 0 ? t("recomendada") : t("neural"),
                        })),
                      },
                      {
                        titulo: t("Vozes do navegador"),
                        opcoes: [
                          {
                            valor: "",
                            rotulo: t("Automática"),
                            detalhe: t("a melhor do navegador"),
                          },
                          ...vozes.map((v) => ({
                            valor: v.name,
                            rotulo: v.name
                              .replace(/^(Microsoft|Google)\s+/, "")
                              .replace(/\s*-\s*(Portuguese|English).*$/, ""),
                            detalhe: vozNatural(v)
                              ? t("mais natural")
                              : t("do navegador"),
                          })),
                        ],
                      },
                    ]}
                  />
                  <button
                    type="button"
                    className="botao secundario a11y-acao"
                    onClick={() => {
                      falar(t(TESTE));
                      setLendo(true);
                    }}
                  >
                    {t("Testar")}
                  </button>
                </div>
                {vozPiper && piper.voz === vozPiper && (
                  <div className="a11y-download" role="status">
                    {piper.situacao === "baixando" && (
                      <>
                        <span>
                          {piper.progresso > 0
                            ? t("Baixando a voz: {p}%", {
                                p: Math.round(piper.progresso * 100),
                              })
                            : t("Abrindo a voz…")}
                        </span>
                        <span className="a11y-barra" aria-hidden="true">
                          <span
                            style={{
                              width: `${Math.round(piper.progresso * 100)}%`,
                            }}
                          />
                        </span>
                      </>
                    )}
                    {piper.situacao === "pronta" && (
                      <span>
                        {t("✓ Voz pronta e guardada neste navegador.")}
                      </span>
                    )}
                    {piper.situacao === "erro" && (
                      <span>
                        {t(
                          "Não deu para abrir a voz neural ({erro}). Enquanto isso, o site usa a voz do navegador.",
                          {
                            erro: piper.erro,
                          },
                        )}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div data-tour="a11y-ritmo" className="a11y-linha a11y-coluna">
                <label className="a11y-nome" htmlFor={`${tituloId}-ritmo`}>
                  <span>
                    {t("Velocidade da leitura:")}{" "}
                    <strong>{formatarRitmo(prefs.ritmo)}</strong>
                  </span>
                </label>
                <input
                  id={`${tituloId}-ritmo`}
                  className="a11y-ritmo"
                  type="range"
                  min={RITMO_MIN}
                  max={RITMO_MAX}
                  step="0.1"
                  value={prefs.ritmo}
                  aria-valuetext={t("{v} vezes", {
                    v: formatarRitmo(prefs.ritmo).replace("×", ""),
                  })}
                  onChange={(e) => mudarRitmo(e.target.value)}
                  style={{
                    "--pct": `${((prefs.ritmo - RITMO_MIN) / (RITMO_MAX - RITMO_MIN)) * 100}%`,
                  }}
                />
                {fala && Number(prefs.ritmo) > limiteDaVoz() && (
                  <p className="a11y-aviso" role="status">
                    {t(
                      "Esta voz só vai até {v}, então vai ler nessa velocidade. Para ouvir mais rápido, escolha uma voz do Pensa Primeiro (vai até 5×).",
                      { v: formatarRitmo(limiteDaVoz()) },
                    )}
                  </p>
                )}
                <div className="a11y-atalhos-ritmo">
                  {ATALHOS_RITMO.map(([nome, valor]) => (
                    <button
                      key={valor}
                      type="button"
                      aria-pressed={Number(prefs.ritmo) === valor}
                      onClick={() => mudarRitmo(valor)}
                    >
                      {t(nome)}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div data-tour="a11y-tema" className="a11y-linha">
            <span className="a11y-nome" id={`${tituloId}-tema`}>
              {t("Tema")}
            </span>
            <div
              className="a11y-tamanhos"
              role="radiogroup"
              aria-labelledby={`${tituloId}-tema`}
            >
              {Object.entries(TEMAS).map(([id, nome]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={prefs.tema === id}
                  className={prefs.tema === id ? "ativo" : ""}
                  onClick={(e) => trocarTema(id, e)}
                >
                  {t(nome)}
                </button>
              ))}
            </div>
          </div>

          <div className="a11y-linha a11y-coluna" data-tour="a11y-idioma">
            <span className="a11y-nome">{t("Idioma")}</span>
            <TrocaIdioma />
          </div>

          <div data-tour="a11y-tamanho" className="a11y-linha">
            <span className="a11y-nome" id={`${tituloId}-texto`}>
              {t("Tamanho do texto")}
            </span>
            <div
              className="a11y-tamanhos"
              role="radiogroup"
              aria-labelledby={`${tituloId}-texto`}
            >
              {Object.entries(TAMANHOS).map(([id, nome]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={prefs.texto === id}
                  className={prefs.texto === id ? "ativo" : ""}
                  onClick={() => mudarPreferencia("texto", id)}
                >
                  {t(nome)}
                </button>
              ))}
            </div>
          </div>

          <Interruptor
            tour="a11y-contraste"
            ligado={prefs.contraste}
            aoMudar={(v) => mudarPreferencia("contraste", v)}
          >
            {t("Alto contraste")}
          </Interruptor>

          <Interruptor
            tour="a11y-calmo"
            ligado={prefs.calmo}
            aoMudar={(v) => mudarPreferencia("calmo", v)}
            descricao={t("Para as animações do site e dos robôs.")}
          >
            {t("Menos animação")}
          </Interruptor>

          <Interruptor
            tour="a11y-parafuso"
            ligado={prefs.parafuso}
            aoMudar={(v) => mudarPreferencia("parafuso", v)}
            descricao={t(
              "Na primeira vez em cada tela, o robozinho explica como ela funciona.",
            )}
          >
            {t("Parafuso explica as telas novas")}
          </Interruptor>

          <details data-tour="a11y-atalhos" className="a11y-lista">
            <summary>{t("Atalhos de teclado")}</summary>
            <dl>
              {ATALHOS.map(([tecla, faz]) => (
                <div key={tecla}>
                  <dt>
                    <kbd>{t(tecla)}</kbd>
                  </dt>
                  <dd>{t(faz)}</dd>
                </div>
              ))}
            </dl>
          </details>

          <div className="a11y-rodape" data-tour="a11y-rodape">
            <button
              type="button"
              className="botao secundario"
              onClick={chamarTour}
            >
              {t("Chamar o Parafuso (tour)")}
            </button>
            <button
              type="button"
              className="botao discreto"
              onClick={() => {
                setAberto(false);
                botaoRef.current?.focus();
              }}
            >
              {t("Fechar")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
