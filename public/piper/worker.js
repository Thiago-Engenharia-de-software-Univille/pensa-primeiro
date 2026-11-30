/* Voz neural do Pensa Primeiro (Piper), rodando em segundo plano para não travar a página.
 *
 * - Motor: ONNX Runtime Web (cdnjs).
 * - Fonemas: eSpeak NG atual compilado para WebAssembly (Echogarden, jsdelivr), convertidos
 *   para os sons com que cada voz foi treinada (ver paraIds).
 * - Vozes: modelos oficiais do Piper em português do Brasil (Hugging Face, licença aberta).
 *
 * O modelo (~63 MB) é baixado uma vez e guardado no cache do navegador.
 * A velocidade é feita no próprio modelo (length_scale): a voz fala mais rápido de verdade,
 * em vez de só acelerar o áudio, por isso continua natural em velocidades altas.
 *
 * Mensagens recebidas:  { tipo: "carregar", voz }  |  { tipo: "falar", id, texto, escala }
 * Mensagens enviadas:   { tipo: "progresso", carregado, total } | { tipo: "pronto", voz }
 *                       { tipo: "audio", id, pcm, taxa } | { tipo: "erro", id?, mensagem }
 */

const ORT = "https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/";
const ESPEAK = "https://cdn.jsdelivr.net/npm/@echogarden/espeak-ng-emscripten@0.3.5/";
const MODELOS = "https://huggingface.co/rhasspy/piper-voices/resolve/main/";
const CACHE = "pensa-piper-v1";

importScripts(ORT + "ort.wasm.min.js");
ort.env.wasm.wasmPaths = ORT;
ort.env.wasm.numThreads = 1; // sem isolamento de origem não há threads; 1 é o estável

let sessao = null;
let config = null;
let vozAtual = null;
let carregando = null;
let fila = Promise.resolve();

const caminho = (voz) => {
  const [local, nome, qualidade] = voz.split("-"); // pt_BR-faber-medium → pt/pt_BR/faber/medium/
  return `${MODELOS}${local.slice(0, 2)}/${local}/${nome}/${qualidade}/${voz}.onnx`;
};

async function baixar(url, aoProgresso, signal) {
  let cache = null;
  try {
    cache = await caches.open(CACHE);
    const guardado = await cache.match(url);
    if (guardado) return guardado.arrayBuffer();
  } catch {}
  const resp = await fetch(url, { signal });
  if (!resp.ok) throw new Error(`Não consegui baixar a voz (${resp.status}).`);
  const total = Number(resp.headers.get("content-length")) || 0;
  const leitor = resp.body.getReader();
  const partes = [];
  let lido = 0;
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) break;
    partes.push(value);
    lido += value.length;
    aoProgresso?.(lido, total);
  }
  const blob = new Blob(partes);
  try {
    await cache?.put(url, new Response(blob));
  } catch {}
  return blob.arrayBuffer();
}

async function carregar(voz) {
  if (vozAtual === voz && sessao) return;
  if (carregando?.voz === voz) return carregando.promessa;
  const controle = new AbortController();
  const promessa = (async () => {
    const url = caminho(voz);
    const cfg = JSON.parse(new TextDecoder().decode(await baixar(url + ".json", null, controle.signal)));
    const modelo = await baixar(url, (carregado, total) => postMessage({ tipo: "progresso", voz, carregado, total }), controle.signal);
    const nova = await ort.InferenceSession.create(modelo, { executionProviders: ["wasm"] });
    if (controle.signal.aborted) throw new DOMException("cancelado", "AbortError");
    config = cfg;
    sessao = nova;
    vozAtual = voz;
    postMessage({ tipo: "pronto", voz });
  })();
  carregando = { voz, promessa, controle };
  try {
    await promessa;
  } finally {
    carregando = null;
  }
}

// ---------- texto → fonemas → números ----------
let espeak = null;
function obterEspeak() {
  espeak ??= (async () => {
    const { default: iniciar } = await import(ESPEAK + "espeak-ng.js");
    const modulo = await iniciar({ locateFile: (arquivo) => ESPEAK + arquivo });
    return new modulo.eSpeakNGWorker();
  })();
  return espeak;
}

const ACENTOS = new Set(["ˈ", "ˌ"]);
const CONSOANTES = new Set([..."pbtdkgɡfvszʃʒmnɲlʎ"]);

// O eSpeak do navegador escreve alguns sons do português do Brasil de um jeito que as vozes
// nunca viram no treino (dá sotaque estranho). Aqui eles viram os sons do treino:
// "æ" (a fraco do fim) → "ɐ", "y" (e fraco do fim) → "ɪ", "r" forte → "x", "r" depois de
// consoante → "ɾ". As contagens de sons do próprio modelo (phoneme_counts) confirmam a troca.
function ajustarPtBr(som, anterior) {
  if (som === "æ") return "ɐ";
  if (som === "y") return "ɪ";
  if (som === "r") return CONSOANTES.has(anterior) ? "ɾ" : "x";
  if (som === "ə") return ""; // vogal "de apoio" ("pɔɾətɐ"), quase inexistente no treino
  return som;
}

function paraIds(linhas, pontuacoes) {
  const mapa = config.phoneme_id_map;
  const ptBr = config.espeak.voice.startsWith("pt");
  const ids = [mapa["^"][0], 0];
  const por = (s) => {
    if (mapa[s]) ids.push(mapa[s][0], 0);
  };
  let anterior = " ";
  linhas.forEach((linha, i) => {
    linha
      .trim()
      .split(/\s+/)
      .forEach((palavra, j) => {
        if (j > 0) por(" ");
        for (const bruto of palavra.split("_").filter(Boolean)) {
          let resto = bruto;
          while (ACENTOS.has(resto[0])) {
            por(resto[0]);
            resto = resto.slice(1);
          }
          if (!resto) continue;
          if (ptBr) resto = ajustarPtBr(resto, anterior);
          if (!resto) continue;
          if (mapa[resto]) por(resto); // som inteiro conhecido (inclui ditongos como "eɪ")
          else for (const c of resto) por(c); // senão, letra por letra (ex.: "ɐ" + til)
          anterior = [...resto].at(-1);
        }
        anterior = " ";
      });
    if (pontuacoes[i]) por(pontuacoes[i]);
    if (i < linhas.length - 1) por(" ");
  });
  ids.push(mapa["$"][0]);
  return ids;
}

async function fonemas(texto) {
  const voz = await obterEspeak();
  voz.set_voice(config.espeak.voice);
  // o eSpeak devolve uma linha por trecho e sem pontuação: separa os trechos aqui para
  // devolver as pausas (vírgula, ponto, interrogação) que a voz conhece
  const trechos = texto.match(/[^,.;:!?]+[,.;:!?]*/g) ?? [texto];
  const linhas = [];
  const pontuacoes = [];
  for (const trecho of trechos) {
    const pont = (trecho.match(/[,.;:!?]+$/) ?? [""])[0].slice(-1);
    const fala = trecho.replace(/[,.;:!?]+$/, "").trim();
    if (!fala) continue;
    const { code, ipa } = voz.synthesize_ipa(fala);
    if (code !== 0 || !ipa?.trim()) continue;
    linhas.push(ipa.replace(/\n+/g, " "));
    pontuacoes.push(pont);
  }
  if (!linhas.length) throw new Error("Não consegui ler esse texto.");
  return paraIds(linhas, pontuacoes);
}

async function sintetizar(texto, escala) {
  const ids = await fonemas(texto);
  const { noise_scale, length_scale, noise_w } = config.inference;
  const entradas = {
    input: new ort.Tensor("int64", BigInt64Array.from(ids, BigInt), [1, ids.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor("float32", Float32Array.from([noise_scale, length_scale * escala, noise_w]), [3]),
  };
  if (Object.keys(config.speaker_id_map ?? {}).length)
    entradas.sid = new ort.Tensor("int64", BigInt64Array.from([0n]), [1]);
  const { output } = await sessao.run(entradas);
  return output.data;
}

onmessage = ({ data }) => {
  // pediu outra voz no meio de um download (ex.: trocou o idioma): cancela o antigo na hora,
  // em vez de esperar os ~60 MB dele terminarem na fila
  if (data.tipo === "carregar" && carregando && carregando.voz !== data.voz) carregando.controle.abort();
  // uma coisa por vez: o modelo não roda duas sínteses ao mesmo tempo
  fila = fila.then(async () => {
    try {
      if (data.tipo === "carregar") {
        await carregar(data.voz);
      } else if (data.tipo === "fonemas") {
        // para conferir a conversão (teste): devolve os sons que iriam para a voz
        await carregar(data.voz);
        const ids = await fonemas(data.texto);
        const nomes = Object.fromEntries(Object.entries(config.phoneme_id_map).map(([k, v]) => [v[0], k]));
        postMessage({ tipo: "fonemas", id: data.id, sons: ids.filter((n) => n !== 0).map((n) => nomes[n]).join("") });
      } else if (data.tipo === "falar") {
        await carregar(data.voz);
        const pcm = await sintetizar(data.texto, data.escala ?? 1);
        const copia = new Float32Array(pcm);
        postMessage({ tipo: "audio", id: data.id, pcm: copia, taxa: config.audio.sample_rate }, [copia.buffer]);
      }
    } catch (e) {
      if (e?.name === "AbortError" && data.id == null) return; // download cancelado de propósito
      postMessage({ tipo: "erro", id: data.id, mensagem: e?.message ?? String(e) });
    }
  });
};
