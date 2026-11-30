// Vozes neurais do Pensa Primeiro (Piper), opcionais. Rodam no navegador, em segundo plano
// (public/piper/worker.js). O modelo só é baixado quando a pessoa escolhe a voz e fica
// guardado no cache do navegador.
//
// Velocidade: até 2× é o próprio modelo que fala mais rápido (natural); acima disso o
// áudio é acelerado mantendo o tom da voz (preservesPitch). Assim chega a 5× sem afinar.

export const VOZES_PIPER = {
  pt: [
    { id: "pt_BR-faber-medium", nome: "Faber" },
    { id: "pt_BR-cadu-medium", nome: "Cadu" },
    { id: "pt_BR-jeff-medium", nome: "Jeff" },
  ],
  en: [
    { id: "en_US-lessac-medium", nome: "Lessac" },
    { id: "en_US-ryan-medium", nome: "Ryan" },
    { id: "en_US-amy-medium", nome: "Amy" },
  ],
};
/** A voz neural é do idioma pedido? ("pt_BR-…" é pt, "en_US-…" é en) */
export const doIdioma = (voz, idioma) =>
  voz.startsWith(idioma === "en" ? "en_" : "pt_");
export const PREFIXO = "piper:";
export const ehPiper = (nome) =>
  typeof nome === "string" && nome.startsWith(PREFIXO);
export const idPiper = (nome) => nome.slice(PREFIXO.length);
export const RITMO_NATIVO_MAX = 2;
const CACHE = "pensa-piper-v1";
const MODELOS = "https://huggingface.co/rhasspy/piper-voices/resolve/main/";

// ---------- estado (para o painel mostrar o download) ----------
let estado = { voz: null, situacao: "nada", progresso: 0, erro: null }; // nada | baixando | pronta | erro
const ouvintes = new Set();
function mudar(novo) {
  estado = { ...estado, ...novo };
  ouvintes.forEach((f) => f());
}
export const lerEstadoPiper = () => estado;
export function assinarPiper(f) {
  ouvintes.add(f);
  return () => ouvintes.delete(f);
}

// ---------- worker ----------
let worker = null;
let seq = 0;
const pedidos = new Map();

function obterWorker() {
  if (worker) return worker;
  worker = new Worker("/piper/worker.js");
  worker.onmessage = ({ data }) => {
    if (data.tipo === "progresso") {
      if (data.total && data.voz === estado.voz)
        mudar({ situacao: "baixando", progresso: data.carregado / data.total });
    } else if (data.tipo === "pronto") {
      mudar({ voz: data.voz, situacao: "pronta", progresso: 1, erro: null });
    } else if (data.tipo === "audio") {
      pedidos.get(data.id)?.resolve(data);
      pedidos.delete(data.id);
    } else if (data.tipo === "erro") {
      if (data.id != null && pedidos.has(data.id)) {
        pedidos.get(data.id).reject(new Error(data.mensagem));
        pedidos.delete(data.id);
      } else mudar({ situacao: "erro", erro: data.mensagem });
    }
  };
  worker.onerror = () => {
    mudar({
      situacao: "erro",
      erro: "A voz neural não abriu neste navegador.",
    });
    pedidos.forEach((p) => p.reject(new Error("worker")));
    pedidos.clear();
    worker = null;
  };
  return worker;
}

const urlDoModelo = (voz) => {
  const [local, nome, qualidade] = voz.split("-");
  return `${MODELOS}${local.slice(0, 2)}/${local}/${nome}/${qualidade}/${voz}.onnx`;
};

/** A voz já foi baixada antes (está no cache do navegador)? */
export async function jaBaixada(voz) {
  try {
    return !!(await (await caches.open(CACHE)).match(urlDoModelo(voz)));
  } catch {
    return false;
  }
}

/** Começa a baixar/abrir a voz (o painel chama ao escolher). */
export function prepararPiper(voz) {
  if (estado.voz === voz && estado.situacao === "pronta") return;
  mudar({ voz, situacao: "baixando", progresso: 0, erro: null });
  obterWorker().postMessage({ tipo: "carregar", voz });
}

/** Gera o áudio de uma frase. escala < 1 = mais rápido (feito pelo modelo). */
export function sintetizar(voz, texto, escala = 1) {
  if (
    estado.voz !== voz ||
    estado.situacao === "nada" ||
    estado.situacao === "erro"
  )
    prepararPiper(voz);
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pedidos.set(id, { resolve, reject });
    obterWorker().postMessage({ tipo: "falar", id, voz, texto, escala });
  });
}

// ---------- tocar ----------

// tira o silêncio do começo e do fim (com uma folguinha), para as frases emendarem bem
function aparar(pcm, taxa) {
  const limite = 0.008;
  let ini = 0;
  let fim = pcm.length - 1;
  while (ini < fim && Math.abs(pcm[ini]) < limite) ini++;
  while (fim > ini && Math.abs(pcm[fim]) < limite) fim--;
  const folga = Math.round(taxa * 0.05);
  return pcm.subarray(
    Math.max(0, ini - folga),
    Math.min(pcm.length, fim + folga),
  );
}

function wav(pcm, taxa) {
  const buf = new ArrayBuffer(44 + pcm.length * 2);
  const v = new DataView(buf);
  const txt = (o, s) =>
    [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  txt(0, "RIFF");
  v.setUint32(4, 36 + pcm.length * 2, true);
  txt(8, "WAVE");
  txt(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, taxa, true);
  v.setUint32(28, taxa * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  txt(36, "data");
  v.setUint32(40, pcm.length * 2, true);
  for (let i = 0; i < pcm.length; i++)
    v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 0x7fff, true);
  return new Blob([buf], { type: "audio/wav" });
}

let tocando = null;

/** Toca o áudio gerado. "acelerar" > 1 acelera sem mudar o tom. */
export function tocar({ pcm, taxa }, acelerar, { aoComecar, aoFim }) {
  parar();
  const url = URL.createObjectURL(wav(aparar(pcm, taxa), taxa));
  const audio = new Audio(url);
  audio.preservesPitch = true;
  audio.playbackRate = acelerar;
  let acabou = false;
  const fim = () => {
    if (acabou) return;
    acabou = true;
    URL.revokeObjectURL(url);
    if (tocando === audio) tocando = null;
    aoFim();
  };
  audio.onplaying = () => aoComecar?.();
  audio.onended = fim;
  audio.onerror = fim;
  tocando = audio;
  audio.play().catch(fim); // sem um clique antes, o navegador pode bloquear o som
}

export function parar() {
  if (!tocando) return;
  const a = tocando;
  tocando = null;
  a.onended = null;
  a.onerror = null;
  a.pause();
  URL.revokeObjectURL(a.src);
}
