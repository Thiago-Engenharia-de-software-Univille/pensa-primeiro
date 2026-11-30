"use client";

import Link from "next/link";
import { useState } from "react";
import Medidor from "@/components/Medidor";
import Robo from "@/components/Robo";
import { useIdioma, useT } from "@/components/Idioma";
import { localeDe } from "@/lib/i18n";
import { perguntaNoIdioma } from "@/lib/perguntas";
import {
  useHistorico,
  useConferencias,
  limpar,
  RESULTADOS,
} from "@/lib/historico";
import { NIVEIS } from "@/lib/nivel";
import {
  ORDEM,
  autonomia as calcularAutonomia,
  contarResultados,
  conquistas as calcularConquistas,
  porMateria,
  porNivel,
  proximoPasso as calcularProximoPasso,
  sequenciaDeDias,
  ultimosDias,
} from "@/lib/estatisticas";
import Tour from "@/components/Tour";
import { TOUR_PAINEL } from "@/lib/tours";
import styles from "./painel.module.css";

const formatarData = (iso, locale) =>
  new Date(iso).toLocaleDateString(locale, { day: "numeric", month: "short" });
// "1 pergunta" / "3 perguntas" (as duas formas passam pelo dicionário)
const plural = (t, n, um, varios) => `${n} ${n === 1 ? t(um) : t(varios)}`;

export default function Painel() {
  const t = useT();
  const idioma = useIdioma();
  const historico = useHistorico();
  const conferencias = useConferencias();
  const total = historico.length;

  if (total === 0 && conferencias.length === 0) {
    return (
      <section className={styles.vazio}>
        <div className={styles.vazioTexto}>
          <h1 className={styles.titulo}>{t("Seu painel ainda está vazio.")}</h1>
          <p className={styles.sub}>
            {t(
              "Resolva a primeira pergunta e aqui aparece quanto você conseguiu fazer sem abrir a resposta.",
            )}
          </p>
          <div className="acoes">
            <Link href="/estudar" className="botao">
              {t("Começar a estudar")}
            </Link>
            <Link href="/confira" className="botao secundario">
              {t("Confira a IA")}
            </Link>
          </div>
        </div>
        <Robo className={styles.roboVazio} />
      </section>
    );
  }

  const achados = conferencias.filter((c) => c.acertou).length;
  const mediaDicas = total
    ? (historico.reduce((soma, s) => soma + s.dicas, 0) / total).toLocaleString(
        localeDe(idioma),
        {
          maximumFractionDigits: 1,
        },
      )
    : "0";
  const sequencia = sequenciaDeDias(historico);
  const proximo = calcularProximoPasso(historico);

  return (
    <section className={styles.tela}>
      <h1 className={styles.titulo}>{t("Seu painel")}</h1>

      {/* resumo em números */}
      <ul className={styles.resumo} data-tour="resumo">
        <li
          data-tip={t("Perguntas que você terminou neste navegador.")}
          data-tip-alinha="esquerda"
        >
          <strong>{total}</strong>
          <span>
            {total === 1 ? t("pergunta estudada") : t("perguntas estudadas")}
          </span>
        </li>
        <li
          data-tip={t(
            "Dias seguidos com pelo menos uma pergunta, contando até hoje.",
          )}
        >
          <strong>{sequencia}</strong>
          <span>
            {sequencia === 1
              ? t("dia seguido estudando")
              : t("dias seguidos estudando")}
          </span>
        </li>
        <li
          data-tip={t(
            "Quantas dicas você abriu, em média, em cada pergunta. Menos dicas = mais autonomia.",
          )}
        >
          <strong>{mediaDicas}</strong>
          <span>{t("dicas por pergunta, em média")}</span>
        </li>
        <li
          data-tip={t(
            "Rodadas do Confira a IA em que você achou a frase errada, de quantas jogou.",
          )}
          data-tip-alinha="direita"
        >
          <strong>
            {achados}
            <small>/{conferencias.length}</small>
          </strong>
          <span>{t("erros da IA encontrados")}</span>
        </li>
      </ul>

      {proximo && (
        <div className={styles.proximo}>
          <div>
            <p className={styles.proximoRotulo}>{t("Próximo passo")}</p>
            <p>
              {proximo.tipo === "nunca"
                ? t("Você ainda não tentou {materia}.", {
                    materia: t(proximo.pergunta.materia),
                  })
                : t(
                    "Em {materia} você precisou da resposta. Que tal tentar de novo?",
                    {
                      materia: t(proximo.pergunta.materia),
                    },
                  )}
            </p>
            {proximo.faltam > 1 && (
              <p className={styles.nota}>
                {plural(
                  t,
                  proximo.faltam,
                  "pergunta ainda não tentada",
                  "perguntas ainda não tentadas",
                )}
                .
              </p>
            )}
          </div>
          <Link href={`/estudar?p=${proximo.pergunta.id}`} className="botao">
            {t("Estudar {materia}", {
              materia: perguntaNoIdioma(proximo.pergunta, idioma).materia,
            })}
          </Link>
        </div>
      )}

      {total > 0 ? <Estudo historico={historico} /> : <SemEstudo />}

      {conferencias.length > 0 && <SensoCritico conferencias={conferencias} />}

      <Conquistas historico={historico} conferencias={conferencias} />
      <span data-tour-pagina="painel" hidden />
      <Tour id="painel" passos={TOUR_PAINEL} depoisDe="geral" />

      <div className="acoes">
        <Link href="/estudar" className="botao">
          {t("Estudar outra pergunta")}
        </Link>
        {conferencias.length === 0 && (
          <Link href="/confira" className="botao secundario">
            {t("Confira a IA")}
          </Link>
        )}
        <button
          className="botao discreto"
          onClick={limpar}
          data-ajuda="apagar"
          data-tip={t(
            "Apaga tudo o que foi salvo neste navegador: perguntas, rodadas e conquistas.",
          )}
        >
          {t("Apagar histórico")}
        </button>
      </div>
    </section>
  );
}

function Estudo({ historico }) {
  const t = useT();
  const idioma = useIdioma();
  const contagem = contarResultados(historico);
  const autonomia = calcularAutonomia(historico);
  // "travei" só aparece se já aconteceu (é exclusivo da pergunta livre)
  const visiveis = ORDEM.filter((r) => r !== "travei" || contagem.travei > 0);
  const materias = porMateria(historico);
  const niveis = porNivel(historico);
  const totalComNivel = Object.values(niveis).reduce((a, b) => a + b, 0);

  return (
    <>
      <div className={styles.destaque}>
        <Medidor valor={autonomia} className={styles.medidor} />
        <div>
          <strong className={styles.numero}>{autonomia}%</strong>
          <p className={styles.legendaNumero}>
            {t("das perguntas você resolveu sem abrir a resposta")}
          </p>
        </div>
      </div>

      <div className={styles.divisao}>
        <h2 className={styles.subtitulo} data-ajuda="resultados">
          {t("Como você resolveu")}
        </h2>
        <div
          className={styles.barra}
          role="img"
          aria-label={visiveis
            .map((r) => `${t(RESULTADOS[r])}: ${contagem[r]}`)
            .join(", ")}
        >
          {visiveis.map((r) =>
            contagem[r] > 0 ? (
              <span
                key={r}
                className={styles[r]}
                style={{ flexGrow: contagem[r] }}
              />
            ) : null,
          )}
        </div>
        <Legenda visiveis={visiveis} contagem={contagem} />
      </div>

      <UltimosDias historico={historico} visiveis={visiveis} />

      <div className={styles.divisao}>
        <h2 className={styles.subtitulo} data-ajuda="materias">
          {t("Por matéria")}
        </h2>
        <p className={styles.nota}>
          {t("Quanto de cada matéria você resolveu sem abrir a resposta.")}
        </p>
        {["escola", "programacao"].map((area) => {
          const lista = materias.filter((m) =>
            area === "escola" ? m.area !== "programacao" : m.area === area,
          );
          if (!lista.length) return null;
          return (
            <div key={area} className={styles.grupoMateria}>
              <h3>{area === "escola" ? t("Escola") : t("Programação")}</h3>
              <ul className={styles.materias}>
                {lista.map((m) => (
                  <li key={m.materia}>
                    <span className={styles.nomeMateria}>{t(m.materia)}</span>
                    <span className={styles.trilhoMateria} aria-hidden="true">
                      <span style={{ width: `${Math.max(m.pct, 2)}%` }} />
                    </span>
                    <span className={styles.valorMateria}>
                      {m.pct}%
                      <small>
                        {" "}
                        · {plural(t, m.total, "pergunta", "perguntas")}
                      </small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {totalComNivel > 0 && (
        <div className={styles.divisao}>
          <h2 className={styles.subtitulo} data-ajuda="niveis">
            {t("Nível de ajuda que você usou")}
          </h2>
          <ul className={styles.niveis}>
            {Object.entries(NIVEIS).map(([id, n]) => (
              <li key={id}>
                <strong>{niveis[id]}</strong>
                <span>{t(n.nome)}</span>
              </li>
            ))}
          </ul>
          {niveis.dificil === 0 && (
            <p className={styles.nota}>
              {t("Quando se sentir seguro, tente uma pergunta no difícil.")}
            </p>
          )}
        </div>
      )}

      <div className={styles.divisao}>
        <h2 className={styles.subtitulo} data-ajuda="ultimas">
          {t("Últimas perguntas")}
        </h2>
        <table className={styles.tabela}>
          <thead>
            <tr>
              <th>{t("Matéria")}</th>
              <th>{t("Resultado")}</th>
              <th>{t("Dicas")}</th>
              <th>{t("Nível")}</th>
              <th>{t("Dia")}</th>
            </tr>
          </thead>
          <tbody>
            {historico.slice(0, 8).map((s) => (
              <tr key={s.data}>
                <td>{t(s.materia)}</td>
                <td>
                  <span className={`${styles.cor} ${styles[s.resultado]}`} />
                  {t(RESULTADOS[s.resultado])}
                </td>
                <td>{s.dicas}</td>
                <td>{NIVEIS[s.nivel] ? t(NIVEIS[s.nivel].nome) : "—"}</td>
                <td>{formatarData(s.data, localeDe(idioma))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Legenda({ visiveis, contagem }) {
  const t = useT();
  return (
    <ul className={styles.legenda}>
      {visiveis.map((r) => (
        <li key={r}>
          <span className={`${styles.cor} ${styles[r]}`} />
          {t(RESULTADOS[r])}
          {contagem && <strong>{contagem[r]}</strong>}
        </li>
      ))}
    </ul>
  );
}

// Colunas empilhadas dos últimos 7 dias. Cada dia é um alvo de foco/hover com o detalhe;
// a mesma informação também está na tabela logo abaixo (o tooltip nunca é o único caminho).
function UltimosDias({ historico, visiveis }) {
  const t = useT();
  const idioma = useIdioma();
  const dias = ultimosDias(historico, 7, new Date(), localeDe(idioma));
  const [ativo, setAtivo] = useState(null);
  const maximo = Math.max(1, ...dias.map((d) => d.total));
  const ALTURA = 140;

  return (
    <div className={styles.divisao}>
      <h2 className={styles.subtitulo} data-ajuda="semana">
        {t("Últimos 7 dias")}
      </h2>
      <Legenda visiveis={visiveis} />
      <div className={styles.grafico} onPointerLeave={() => setAtivo(null)}>
        <div className={styles.linhaBase} aria-hidden="true" />
        {dias.map((d, i) => (
          <button
            key={d.chave}
            type="button"
            className={`${styles.coluna} ${ativo === i ? styles.colunaAtiva : ""}`}
            onPointerEnter={() => setAtivo(i)}
            onFocus={() => setAtivo(i)}
            onBlur={() => setAtivo(null)}
            aria-label={`${d.data}: ${plural(t, d.total, "pergunta", "perguntas")}`}
          >
            <span
              className={styles.pilha}
              style={{ height: (d.total / maximo) * ALTURA }}
            >
              {visiveis.map((r) =>
                d[r] > 0 ? (
                  <span
                    key={r}
                    className={styles[r]}
                    style={{ flexGrow: d[r] }}
                  />
                ) : null,
              )}
            </span>
            {d.total > 0 && (
              <span className={styles.valorColuna}>{d.total}</span>
            )}
            <span className={styles.rotuloDia}>
              {d.ehHoje ? t("hoje") : d.rotulo}
            </span>
            {ativo === i && (
              <span className={styles.dica} role="tooltip">
                <span className={styles.dicaTitulo}>{d.data}</span>
                {d.total === 0 ? (
                  <span>{t("Nenhuma pergunta")}</span>
                ) : (
                  visiveis.map((r) => (
                    <span key={r} className={styles.dicaLinha}>
                      <span className={`${styles.traco} ${styles[r]}`} />
                      <strong>{d[r]}</strong> {t(RESULTADOS[r])}
                    </span>
                  ))
                )}
              </span>
            )}
          </button>
        ))}
      </div>
      <details className={styles.tabelaDias}>
        <summary>{t("Ver em tabela")}</summary>
        <table className={styles.tabela}>
          <thead>
            <tr>
              <th>{t("Dia")}</th>
              {visiveis.map((r) => (
                <th key={r}>{t(RESULTADOS[r])}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dias.map((d) => (
              <tr key={d.chave}>
                <td>{d.data}</td>
                {visiveis.map((r) => (
                  <td key={r}>{d[r]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

function SemEstudo() {
  const t = useT();
  return (
    <p className={styles.sub}>
      {t(
        "Você ainda não estudou nenhuma pergunta. Quando estudar, aqui aparece quanto resolveu sem abrir a resposta.",
      )}
    </p>
  );
}

function SensoCritico({ conferencias }) {
  const t = useT();
  const achados = conferencias.filter((c) => c.acertou).length;
  // últimas 12 rodadas, da mais antiga para a mais nova
  const recentes = conferencias.slice(0, 12).reverse();

  return (
    <div className={styles.divisao}>
      <h2 className={styles.subtitulo} data-ajuda="senso">
        {t("Senso crítico")}
      </h2>
      <p className={styles.critico}>
        {t("{achados} de {total} erros da IA encontrados no Confira a IA.", {
          achados,
          total: conferencias.length,
        })}
      </p>
      <ol
        className={styles.sequencia}
        aria-label={t("Últimas rodadas, da mais antiga para a mais nova")}
      >
        {recentes.map((c) => (
          <li
            key={c.data}
            className={c.acertou ? styles.achou : styles.passou}
            data-tip={`${t(c.materia)}: ${c.acertou ? t("achou o erro") : t("o erro passou")}`}
          >
            <span className="sr-only">
              {c.acertou ? t("achou") : t("passou")}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Conquistas({ historico, conferencias }) {
  const t = useT();
  const lista = calcularConquistas(historico, conferencias);
  const feitas = lista.filter((c) => c.feita).length;
  return (
    <div className={styles.divisao}>
      <h2 className={styles.subtitulo} data-ajuda="conquistas">
        {t("Conquistas")}{" "}
        <small className={styles.contagemConquistas}>
          {t("{feitas} de {total}", { feitas, total: lista.length })}
        </small>
      </h2>
      <ul className={styles.conquistas}>
        {lista.map((c) => (
          <li key={c.nome} className={c.feita ? styles.conquistaFeita : ""}>
            <span className={styles.selo} aria-hidden="true">
              {c.feita ? "✓" : ""}
            </span>
            <span>
              <strong>{t(c.nome)}</strong>
              <span>{t(c.descricao)}</span>
            </span>
            <span className="sr-only">
              {c.feita ? t("(conquistada)") : t("(ainda não)")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
