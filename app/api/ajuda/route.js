import { ajudaComGemini, iaConfigurada } from "@/lib/gemini";
import {
  classificarLocal,
  IDS_DESTINOS,
  MENSAGEM_ESTUDO,
  MENSAGEM_FORA,
  ROTEIRO,
} from "@/lib/ajuda";
import { filtrar } from "@/lib/filtro";

// POST /api/ajuda  { mensagem, historico: [{ autor: "eu" | "parafuso", texto }] }
// Chat de ajuda do site. O navegador já responde sozinho o que dá (lib/ajuda.js); aqui chega
// só o que sobrou. As travas são repetidas aqui, porque quem manda de verdade é o servidor.
const MAX_MENSAGEM = 300;
const MAX_HISTORICO = 4;

export async function POST(request) {
  if (!mesmaOrigem(request))
    return Response.json({ erro: "origem" }, { status: 403 });
  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return Response.json({ erro: "pedido-invalido" }, { status: 400 });
  }
  const mensagem = String(corpo.mensagem ?? "").trim();
  if (!mensagem || mensagem.length > MAX_MENSAGEM)
    return Response.json({ erro: "pedido-invalido" }, { status: 400 });

  // filtro (texto sem sentido, tentar manipular a IA, palavrão) e assunto, antes da IA
  const barrado = filtrar(mensagem, "tentativa");
  if (barrado)
    return Response.json({
      tipo: "fora",
      resposta:
        barrado.motivo === "manipulacao"
          ? MENSAGEM_FORA
          : "Não entendi. Pode escrever de outro jeito, sobre o site?",
    });
  const local = classificarLocal(mensagem);
  if (local.tipo === "fora")
    return Response.json({ tipo: "fora", resposta: MENSAGEM_FORA });
  if (local.tipo === "estudo")
    return Response.json({
      tipo: "estudo",
      resposta: MENSAGEM_ESTUDO,
      destino: "livre",
    });

  if (!iaConfigurada())
    return Response.json({ erro: "sem-chave" }, { status: 503 });

  const historico = (Array.isArray(corpo.historico) ? corpo.historico : [])
    .slice(-MAX_HISTORICO)
    .filter((m) => m && typeof m.texto === "string")
    .map((m) => ({
      autor: m.autor === "eu" ? "eu" : "parafuso",
      texto: m.texto.slice(0, 240),
    }));
  const ip = (request.headers.get("x-forwarded-for") ?? "local")
    .split(",")[0]
    .trim();
  const idioma = corpo.idioma === "en" ? "en" : "pt";

  try {
    const r = await ajudaComGemini({
      mensagem,
      historico,
      roteiro: ROTEIRO,
      destinos: IDS_DESTINOS,
      ip,
      idioma,
    });
    // a IA só fala quando é sobre o site; nos outros casos, a resposta é sempre a nossa
    if (r.tipo === "estudo")
      return Response.json({
        tipo: "estudo",
        resposta: MENSAGEM_ESTUDO,
        destino: "livre",
      });
    if (r.tipo !== "site" || !aceitavel(r.resposta))
      return Response.json({ tipo: "fora", resposta: MENSAGEM_FORA });
    return Response.json({
      tipo: "site",
      resposta: r.resposta.trim(),
      destino: r.destino,
      acao: r.acao,
    });
  } catch (erro) {
    const limite = erro.codigo === "limite";
    return Response.json(
      { erro: limite ? "limite" : "falha" },
      { status: limite ? 429 : 502 },
    );
  }
}

// resposta curta e sem cara de "IA de uso geral": nada de código, listas ou textão
function aceitavel(texto) {
  if (!texto || texto.length > 420) return false;
  if (/```|<\/?[a-z]+>|^\s*[-*\d]+[.)]\s/m.test(texto)) return false;
  if (texto.split("\n").length > 4) return false;
  return true;
}

function mesmaOrigem(request) {
  const origem = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origem || !host) return false;
  try {
    return new URL(origem).host === host;
  } catch {
    return false;
  }
}
