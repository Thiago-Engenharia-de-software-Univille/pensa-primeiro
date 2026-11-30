/* Voz neural do Pensa Primeiro (Piper), rodando em segundo plano para não travar a página.
 *
 * - Motor: ONNX Runtime Web (cdnjs).
 * - Fonemas: piper_phonemize (eSpeak NG compilado para WebAssembly, jsdelivr).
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
const FONEMAS = "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize";
const MODELOS = "https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/";
const CACHE = "pensa-piper-v1";

importScripts(ORT + "ort.wasm.min.js", FONEMAS + ".js");
ort.env.wasm.wasmPaths = ORT;
ort.env.wasm.numThreads = 1; // sem isolamento de origem não há threads; 1 é o estável

let sessao = null;
let config = null;
let vozAtual = null;
let carregando = null;
let fila = Promise.resolve();

const caminho = (voz) => {
  const [, nome, qualidade] = voz.split("-"); // pt_BR-faber-medium
  return `${MODELOS}${nome}/${qualidade}/${voz}.onnx`;
};

async function baixar(url, aoProgresso) {
  let cache = null;
  try {
    cache = await caches.open(CACHE);
    const guardado = await cache.match(url);
    if (guardado) return guardado.arrayBuffer();
  } catch {}
  const resp = await fetch(url);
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
  const promessa = (async () => {
    const url = caminho(voz);
    config = JSON.parse(new TextDecoder().decode(await baixar(url + ".json")));
    const modelo = await baixar(url, (carregado, total) => postMessage({ tipo: "progresso", carregado, total }));
    sessao = await ort.InferenceSession.create(modelo, { executionProviders: ["wasm"] });
    vozAtual = voz;
    postMessage({ tipo: "pronto", voz });
  })();
  carregando = { voz, promessa };
  try {
    await promessa;
  } finally {
    carregando = null;
  }
}

// texto → números dos fonemas. Uma instância só do eSpeak, reaproveitada entre as frases
// (criar uma nova a cada frase custava ~240 ms); se ela falhar, cria outra e tenta de novo.
let fonemizador = null;
let saida = [];

const novoFonemizador = () =>
  createPiperPhonemize({
    print: (linha) => saida.push(linha),
    printErr: () => {},
    locateFile: (arquivo) =>
      arquivo.endsWith(".wasm") ? FONEMAS + ".wasm" : arquivo.endsWith(".data") ? FONEMAS + ".data" : arquivo,
  });

async function fonemas(texto, tentativa = 0) {
  fonemizador ??= novoFonemizador();
  const modulo = await fonemizador;
  saida = [];
  try {
    modulo.callMain(["-l", config.espeak.voice, "--input", JSON.stringify([{ text: texto }]), "--espeak_data", "/espeak-ng-data"]);
  } catch {}
  let ids = null;
  for (const linha of saida) {
    try {
      ids = JSON.parse(linha).phoneme_ids ?? ids;
    } catch {}
  }
  if (ids?.length) return ids;
  if (tentativa === 0) {
    fonemizador = null;
    return fonemas(texto, 1);
  }
  throw new Error("Não consegui ler esse texto.");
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
  // uma coisa por vez: o modelo não roda duas sínteses ao mesmo tempo
  fila = fila.then(async () => {
    try {
      if (data.tipo === "carregar") {
        await carregar(data.voz);
      } else if (data.tipo === "falar") {
        await carregar(data.voz);
        const pcm = await sintetizar(data.texto, data.escala ?? 1);
        const copia = new Float32Array(pcm);
        postMessage({ tipo: "audio", id: data.id, pcm: copia, taxa: config.audio.sample_rate }, [copia.buffer]);
      }
    } catch (e) {
      postMessage({ tipo: "erro", id: data.id, mensagem: e?.message ?? String(e) });
    }
  });
};
