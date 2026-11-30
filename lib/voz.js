// Voz no navegador, sem chave e sem custo: Web Speech API.
// - Ouvir (reconhecimento): no Chrome e no Edge usa o reconhecimento de fala do Google.
//   Precisa de HTTPS (a Vercel já é) e da permissão do microfone.
// - Falar (síntese): voz do próprio sistema, funciona em quase todo navegador.
// Só um reconhecimento roda por vez: o ditado de um campo pausa os comandos de voz,
// que voltam sozinhos quando o ditado termina (evento "pensa:voz-livre").

const Reconhecimento = () =>
  typeof window === "undefined" ? null : window.SpeechRecognition || window.webkitSpeechRecognition || null;

export const suportaOuvir = () => !!Reconhecimento();
export const suportaFalar = () => typeof window !== "undefined" && "speechSynthesis" in window;

let ativo = null; // { rec, dono }
let falando = false;
let falaAtual = null; // a fala cancelada avisa o fim depois: só a atual conta

/** Começa a ouvir em português. Devolve uma função que para. */
export function ouvir({ dono, continuo = false, aoTexto, aoParcial, aoErro, aoFim }) {
  const R = Reconhecimento();
  if (!R) {
    aoErro?.("sem-suporte");
    return () => {};
  }
  ativo?.rec.abort();
  const rec = new R();
  rec.lang = "pt-BR";
  rec.continuous = continuo;
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    if (falando) return; // não "ouvir" a própria voz do site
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
    window.dispatchEvent(new CustomEvent("pensa:voz-livre", { detail: { dono } }));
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

function vozPortuguesa() {
  const vozes = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("pt"));
  return (
    vozes.find((v) => /google/i.test(v.name) && /br/i.test(v.lang)) ??
    vozes.find((v) => /br/i.test(v.lang)) ??
    vozes[0] ??
    null
  );
}

/** Lê um texto em voz alta (pt-BR). */
export function falar(texto, { aoFim } = {}) {
  if (!suportaFalar() || !texto) return;
  const s = window.speechSynthesis;
  s.cancel();
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 1.03;
  const voz = vozPortuguesa();
  if (voz) fala.voice = voz;
  const terminou = () => {
    if (falaAtual !== fala) return;
    falaAtual = null;
    falando = false;
    window.dispatchEvent(new Event("pensa:fala-fim"));
    aoFim?.();
  };
  fala.onend = terminou;
  fala.onerror = terminou;
  falaAtual = fala;
  falando = true;
  window.dispatchEvent(new Event("pensa:fala-inicio"));
  s.speak(fala);
}

export function calar() {
  if (!suportaFalar()) return;
  falaAtual = null;
  window.speechSynthesis.cancel();
  falando = false;
  window.dispatchEvent(new Event("pensa:fala-fim"));
}

export const estaFalando = () => falando;

/** Junta o que foi ditado ao texto do campo: espaço no meio e maiúscula no começo. */
export function juntarDitado(atual, novo) {
  const limpo = novo.trim();
  if (!limpo) return atual;
  if (!atual.trim()) return limpo[0].toUpperCase() + limpo.slice(1);
  return /\s$/.test(atual) ? atual + limpo : `${atual} ${limpo}`;
}

/** Texto legível de uma parte da página, para ler em voz alta. */
export function textoParaLer(el) {
  if (!el) return "";
  const copia = el.cloneNode(true);
  copia.querySelectorAll("[aria-hidden='true'], svg, script, style, .sr-pular-leitura").forEach((n) => n.remove());
  return copia.textContent.replace(/\s+/g, " ").trim();
}
