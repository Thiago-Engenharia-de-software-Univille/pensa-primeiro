// Voz no navegador, sem chave e sem custo: Web Speech API.
// - Ouvir (reconhecimento): no Chrome e no Edge usa o reconhecimento de fala do Google.
//   Precisa de HTTPS (a Vercel já é) e da permissão do microfone.
// - Falar (síntese): voz do próprio sistema, funciona em quase todo navegador; ou a voz
//   neural do Pensa Primeiro (Piper, lib/piper.js), quando a pessoa escolhe no painel.
import {
  lerPreferencias,
  mudarPreferencia,
  RITMO_MAX,
  RITMO_MIN,
} from "./acessibilidade";
import { idiomaAtual, localeDe } from "./i18n";
import {
  doIdioma,
  ehPiper,
  idPiper,
  lerEstadoPiper,
  parar as pararPiper,
  PREFIXO,
  RITMO_NATIVO_MAX,
  sintetizar,
  tocar,
  VOZES_PIPER,
} from "./piper";

// vozes do navegador ficam estranhas (ou param) acima disso
const SISTEMA_MAX = 3;

// Só um reconhecimento roda por vez: o ditado de um campo pausa os comandos de voz,
// que voltam sozinhos quando o ditado termina (evento "pensa:voz-livre").

const Reconhecimento = () =>
  typeof window === "undefined"
    ? null
    : window.SpeechRecognition || window.webkitSpeechRecognition || null;

export const suportaOuvir = () => !!Reconhecimento();
export const suportaFalar = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;

let ativo = null; // { rec, dono }
let falando = false;

/** Começa a ouvir em português. Devolve uma função que para. */
export function ouvir({
  dono,
  continuo = false,
  aoTexto,
  aoParcial,
  aoErro,
  aoFim,
}) {
  const R = Reconhecimento();
  if (!R) {
    aoErro?.("sem-suporte");
    return () => {};
  }
  ativo?.rec.abort();
  const rec = new R();
  rec.lang = localeDe(idiomaAtual());
  rec.continuous = continuo;
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    if (acabouDeFalar()) return; // não "ouvir" a própria voz do site
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const texto = e.results[i][0].transcript.trim();
      if (!texto) continue;
      if (e.results[i].isFinal) aoTexto?.(texto);
      else aoParcial?.(texto);
    }
  };
  rec.onerror = (e) => aoErro?.(e.error);
  rec.onend = () => {
    if (ativo?.rec === rec) ativo = null;
    aoFim?.();
    window.dispatchEvent(
      new CustomEvent("pensa:voz-livre", { detail: { dono } }),
    );
  };
  try {
    rec.start();
  } catch {
    aoErro?.("ocupado");
    return () => {};
  }
  ativo = { rec, dono };
  return () => rec.stop();
}

export const quemOuve = () => ativo?.dono ?? null;

// ---------- falar ----------
// A voz vem do sistema/navegador. Algumas são bem mais humanas que outras:
// - Edge: "Microsoft Francisca/Thalita/Antonio Online (Natural)", vozes neurais, as melhores;
// - Chrome: "Google português do Brasil";
// - Mac/iPhone: "Luciana" (melhor ainda na versão Aprimorada/Premium);
// - Android: a voz do Google do próprio aparelho.
// Por isso a escolha automática dá nota para cada voz e pega a melhor.

export function notaDaVoz(v) {
  const n = v.name.toLowerCase();
  let nota = 0;
  if ((idiomaAtual() === "en" ? /us/i : /br/i).test(v.lang)) nota += 10;
  if (/natural|neural/.test(n)) nota += 60;
  if (/online/.test(n)) nota += 15;
  if (/premium|enhanced|aprimorad|melhorad/.test(n)) nota += 45;
  if (/google/.test(n)) nota += 35;
  if (
    /francisca|thalita|antonio|brenda|donato|elza|giovanna|humberto|leila|leticia|manuela|nicolau|valerio|yara/.test(
      n,
    )
  )
    nota += 8;
  if (/luciana|felipe/.test(n)) nota += 5;
  if (/espeak|robot|compact/.test(n)) nota -= 40;
  return nota;
}

/** Vozes do idioma do site, da mais natural para a menos. */
export function vozesDoIdioma() {
  if (!suportaFalar()) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) =>
      v.lang?.toLowerCase().replace("_", "-").startsWith(idiomaAtual()),
    )
    .sort((a, b) => notaDaVoz(b) - notaDaVoz(a));
}

export const vozNatural = (v) => notaDaVoz(v) >= 40;

function escolherVoz() {
  const { vozNome } = lerPreferencias();
  const vozes = vozesDoIdioma();
  return (vozNome && vozes.find((v) => v.name === vozNome)) || vozes[0] || null;
}

// Frases curtas soam mais naturais (pausa certa entre elas) e evitam um defeito do
// Chrome, que corta falas com mais de ~15 segundos.
function emFrases(texto) {
  const partes = [];
  for (const frase of texto
    .replace(/\s+/g, " ")
    .match(/[^.!?…:;]+[.!?…:;]*["”»)]*/g) ?? []) {
    let resto = frase.trim();
    while (resto.length > 200) {
      const corte =
        resto.lastIndexOf(",", 200) > 60
          ? resto.lastIndexOf(",", 200) + 1
          : resto.lastIndexOf(" ", 200);
      partes.push(resto.slice(0, corte).trim());
      resto = resto.slice(corte).trim();
    }
    if (resto) partes.push(resto);
  }
  return partes;
}

// lê melhor alguns símbolos do site
const paraFala = (t) =>
  t
    .replace(/R\$\s?([\d.]+),(\d{2})/g, "$1 reais e $2 centavos")
    .replace(/R\$\s?([\d.]+)/g, "$1 reais")
    .replace(/\s*→\s*/g, " para ")
    .replace(/\s·\s/g, ", ")
    .replace(/[↗↖↘↙←↑↓✓✎•·]/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .replace(/[“”"]/g, "");

// Fila própria, uma frase por vez. Mandar tudo de uma vez para o navegador falhava:
// - acima do limite de velocidade da voz, o Chrome não fala nada e não avisa;
// - com muitas frases na fila do navegador, algumas somem.
// Aqui, se uma frase dá erro, ela é repetida mais devagar e o site aprende o limite da voz.
let fila = []; // { texto, aoFim, aoComecar, tentativas }
let atual = null;
let vigia = null;
let fimEm = 0;
let canceladoEm = 0;
const limiteAprendido = new Map(); // nome da voz → maior velocidade que funcionou

function avisarFim() {
  falando = false;
  fimEm = Date.now();
  window.dispatchEvent(new Event("pensa:fala-fim"));
}

export const ritmoAtual = () => {
  const r = Number(lerPreferencias().ritmo);
  return Number.isFinite(r) ? Math.min(Math.max(r, RITMO_MIN), RITMO_MAX) : 1;
};

// a voz do Google no Chrome (online) para de funcionar acima de 2×
function ritmoParaVoz(voz) {
  let max = SISTEMA_MAX;
  if (voz && /google/i.test(voz.name) && !voz.localService) max = 2;
  const aprendido = limiteAprendido.get(voz?.name ?? "");
  if (aprendido) max = Math.min(max, aprendido);
  return Math.min(ritmoAtual(), max);
}

/** Maior velocidade que a voz escolhida aguenta (para o painel avisar). */
export function limiteDaVoz() {
  if (escolheuPiper()) return RITMO_MAX;
  if (!suportaFalar()) return SISTEMA_MAX;
  const voz = escolherVoz();
  let max = SISTEMA_MAX;
  if (voz && /google/i.test(voz.name) && !voz.localService) max = 2;
  const aprendido = limiteAprendido.get(voz?.name ?? "");
  return aprendido ? Math.min(max, aprendido) : max;
}

let piperFalhou = false; // se a voz neural não abrir, segue com a do navegador
// a voz neural escolhida só vale no idioma dela (trocou o idioma: usa a do navegador)
const escolheuPiper = () => {
  const { vozNome } = lerPreferencias();
  return (
    !piperFalhou &&
    ehPiper(vozNome) &&
    doIdioma(idPiper(vozNome), idiomaAtual())
  );
};
// só fala com ela depois de baixada: enquanto baixa, a do navegador segue lendo
const usaPiper = () => {
  if (!escolheuPiper()) return false;
  const { voz, situacao } = lerEstadoPiper();
  return voz === idPiper(lerPreferencias().vozNome) && situacao === "pronta";
};

/**
 * Velocidade diferente de 1×: passa para a voz neural recomendada do idioma (que vai
 * até 5× sem afinar) e ela já começa a baixar. Se já tem uma neural do idioma, fica.
 */
export function vozParaVelocidade(ritmo) {
  if (Number(ritmo) === 1) return;
  const idioma = idiomaAtual();
  const { vozNome } = lerPreferencias();
  if (ehPiper(vozNome) && doIdioma(idPiper(vozNome), idioma)) return;
  piperFalhou = false;
  mudarPreferencia("vozNome", PREFIXO + VOZES_PIPER[idioma][0].id);
}

/**
 * Trocou o idioma com uma voz neural escolhida: passa para a voz equivalente do idioma
 * novo (mesma posição na lista). O download da antiga é cancelado e o da nova começa.
 */
export function vozParaIdioma(idioma) {
  const { vozNome } = lerPreferencias();
  if (!ehPiper(vozNome) || doIdioma(idPiper(vozNome), idioma)) return;
  const outro = idioma === "en" ? "pt" : "en";
  const posicao = VOZES_PIPER[outro].findIndex((v) => v.id === idPiper(vozNome));
  const nova = VOZES_PIPER[idioma][Math.max(posicao, 0)];
  piperFalhou = false;
  mudarPreferencia("vozNome", PREFIXO + nova.id);
}
/** A pessoa escolheu a voz neural de novo: tenta abrir outra vez. */
export const tentarPiperDeNovo = () => {
  piperFalhou = false;
};

// voz neural: gera a frase no worker (já adiantando as próximas) e toca
function proximaPiper(item) {
  const voz = idPiper(lerPreferencias().vozNome);
  const ritmo = ritmoAtual();
  const nativo = Math.min(ritmo, RITMO_NATIVO_MAX);
  const gerar = (it) => (it.audio ??= sintetizar(voz, it.texto, 1 / nativo));
  const audio = gerar(item);
  fila.slice(0, 2).forEach(gerar); // enquanto uma toca, as próximas já vão sendo geradas
  audio.then(
    (som) => {
      if (atual !== item) return;
      tocar(som, ritmo / nativo, {
        aoComecar: () => atual === item && item.aoComecar?.(),
        aoFim: () => {
          if (atual !== item) return;
          atual = null;
          item.aoFim?.();
          proxima();
        },
      });
    },
    () => {
      if (atual !== item) return;
      piperFalhou = true;
      fila.forEach((it) => delete it.audio);
      atual = null;
      fila.unshift(item);
      proxima();
    },
  );
}

function proxima() {
  clearTimeout(vigia);
  if (atual) return;
  const item = fila.shift();
  if (!item) {
    if (falando) avisarFim();
    return;
  }
  atual = item;
  if (usaPiper()) return proximaPiper(item);
  const voz = escolherVoz();
  const fala = new SpeechSynthesisUtterance(item.texto);
  fala.lang = voz?.lang ?? "pt-BR";
  if (voz) fala.voice = voz;
  fala.rate = ritmoParaVoz(voz);
  fala.pitch = 1;
  const terminou = () => {
    if (atual !== item) return;
    atual = null;
    item.aoFim?.();
    proxima();
  };
  fala.onstart = () => {
    if (atual === item) item.aoComecar?.();
  };
  fala.onend = terminou;
  fala.onerror = (e) => {
    if (atual !== item) return;
    if (e.error === "interrupted" || e.error === "canceled") return terminou();
    if (item.tentativas < 2 && fala.rate > 1) {
      // falhou rápido demais: guarda o limite e tenta a mesma frase mais devagar
      limiteAprendido.set(
        voz?.name ?? "",
        Math.max(1, Math.min(fala.rate - 0.5, 2)),
      );
      item.tentativas += 1;
      atual = null;
      fila.unshift(item);
      return proxima();
    }
    terminou();
  };
  // o Chrome às vezes não avisa o fim: depois de um tempo folgado, segue para a próxima
  vigia = setTimeout(terminou, 4000 + (item.texto.length * 110) / fala.rate);
  // logo depois de um cancel(), o Chrome às vezes descarta a fala seguinte: espera um tiquinho
  if (Date.now() - canceladoEm < 120)
    setTimeout(() => atual === item && window.speechSynthesis.speak(fala), 120);
  else window.speechSynthesis.speak(fala);
}

function enfileirar(texto, aoFim, aoComecar) {
  if ((!suportaFalar() && !usaPiper()) || !texto?.trim()) return;
  const partes = emFrases(paraFala(texto));
  if (!partes.length) return;
  partes.forEach((parte, i) =>
    fila.push({
      texto: parte,
      aoComecar: i === 0 ? aoComecar : null,
      aoFim: i === partes.length - 1 ? aoFim : null,
      tentativas: 0,
    }),
  );
  if (!falando) {
    falando = true;
    window.dispatchEvent(new Event("pensa:fala-inicio"));
  }
  proxima();
}

function limpar() {
  fila = [];
  atual = null;
  clearTimeout(vigia);
  canceladoEm = Date.now();
  pararPiper();
  if (suportaFalar()) window.speechSynthesis.cancel();
}

/** Lê um texto em voz alta, interrompendo o que estava sendo lido. */
export function falar(texto, { aoFim } = {}) {
  limpar();
  falando = false;
  enfileirar(texto, aoFim);
}

/** Lê depois do que já está na fila (narração automática). */
export function narrar(texto) {
  enfileirar(texto);
}

export function calar() {
  limpar();
  destacar(null);
  avisarFim();
}

// ---------- ler a página inteira, destacando o trecho ----------

const BLOCOS =
  "h1, h2, h3, h4, p, li, dt, dd, blockquote, figcaption, caption, th, td, pre, label, summary, .botao, button, a[href]";

let destacado = null;
export function destacar(el) {
  destacado?.classList.remove("lendo-agora");
  destacado = el;
  if (!el) return;
  el.classList.add("lendo-agora");
  const r = el.getBoundingClientRect();
  if (r.top < 70 || r.bottom > window.innerHeight - 20) {
    const calmo =
      document.documentElement.dataset.calmo !== undefined ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "center", behavior: calmo ? "auto" : "smooth" });
  }
}

const visivel = (el) =>
  el.getClientRects().length > 0 &&
  getComputedStyle(el).visibility !== "hidden";

/** Os trechos da página na ordem de leitura (sem repetir o que está dentro de outro). */
export function blocosDe(raiz) {
  const todos = [...raiz.querySelectorAll(BLOCOS)].filter(
    (el) =>
      visivel(el) && !el.closest("[aria-hidden='true'], [data-nao-narrar]"),
  );
  return todos.filter(
    (el) => !todos.some((outro) => outro !== el && outro.contains(el)),
  );
}

/** Lê a página do começo, trecho por trecho, com destaque e rolagem acompanhando. */
export function lerPagina(
  raiz = document.querySelector("main"),
  { aoFim } = {},
) {
  if (!raiz) return;
  limpar();
  falando = false;
  const blocos = blocosDe(raiz)
    .map((el) => [el, textoParaLer(el)])
    .filter(([, t]) => t);
  blocos.forEach(([el, texto], i) =>
    enfileirar(
      texto,
      i === blocos.length - 1
        ? () => {
            destacar(null);
            aoFim?.();
          }
        : null,
      () => destacar(el),
    ),
  );
}

/** Logo depois de o site falar, o microfone ainda pode pegar o eco da voz. */
export const acabouDeFalar = () => falando || Date.now() - fimEm < 700;

export const estaFalando = () => falando;

/** Junta o que foi ditado ao texto do campo: espaço no meio e maiúscula no começo. */
export function juntarDitado(atual, novo) {
  const limpo = novo.trim();
  if (!limpo) return atual;
  if (!atual.trim()) return limpo[0].toUpperCase() + limpo.slice(1);
  return /\s$/.test(atual) ? atual + limpo : `${atual} ${limpo}`;
}

const NAO_LER =
  "[aria-hidden='true'], svg, script, style, [data-nao-narrar], .sr-pular-leitura";

// junta o texto da página como ela aparece: cada bloco (parágrafo, título, item, botão)
// vira uma frase separada, para "Dica 1" não grudar no texto da dica
function coletar(no, partes) {
  if (no.nodeType === Node.TEXT_NODE) {
    partes.push(no.textContent);
    return;
  }
  if (no.nodeType !== Node.ELEMENT_NODE || no.matches(NAO_LER)) return;
  const bloco =
    no.matches("button, a, br, li, label") ||
    !getComputedStyle(no).display.startsWith("inline");
  if (bloco) partes.push("\n");
  for (const filho of no.childNodes) coletar(filho, partes);
  if (bloco) partes.push("\n");
}

/** Junta pedaços de fala: cada um termina com pontuação, sem ponto repetido. */
export function emFala(pedacos) {
  return pedacos
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((l) => (/[.!?…:;,]$/.test(l) ? l : `${l}.`))
    .join(" ");
}

/** Texto legível de uma parte da página, para ler em voz alta. */
export function textoParaLer(el) {
  if (!el || el.closest?.(NAO_LER)) return "";
  const partes = [];
  coletar(el, partes);
  return emFala(partes.join("").split("\n"));
}
