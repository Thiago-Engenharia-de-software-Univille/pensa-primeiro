// Ajuda do site (o chat do Parafuso). Usado no navegador e no servidor.
//
// Ele só fala do Pensa Primeiro. Três camadas, da mais barata para a mais cara:
// 1. respostas prontas (RESPOSTAS) para as dúvidas comuns: na hora e sem gastar IA;
// 2. filtro de assunto: pedidos que não são sobre o site (receita, redação, conta, "quem foi")
//    nem chegam à IA; dúvidas de estudo vão para o Estudar, que é onde o site ajuda nisso;
// 3. só o que sobra vai para o Gemini, com um roteiro do site e regras rígidas; o servidor
//    ainda confere a resposta (ver app/api/ajuda/route.js).

// ---------- lugares do site para onde o Parafuso pode levar ou apontar ----------
// rota: a página; alvo: o que destacar nela; semAlvo: explicação se a parte ainda não aparece
export const DESTINOS = {
  inicio: { nome: "Início", rota: "/", alvo: "main h1", menu: ".marca" },
  "como-funciona": { nome: "Como funciona", rota: "/", alvo: "#como-funciona" },
  estudar: {
    nome: "Estudar",
    rota: "/estudar",
    alvo: "main h1",
    menu: "[data-tour='estudar']",
  },
  escola: {
    nome: "Perguntas da escola",
    rota: "/estudar",
    alvo: "[data-ajuda='escola']",
  },
  programacao: {
    nome: "Perguntas de programação",
    rota: "/estudar",
    alvo: "[data-ajuda='programacao']",
  },
  livre: {
    nome: "Pergunta livre",
    rota: "/estudar",
    alvo: "[data-ajuda='livre']",
  },
  nivel: {
    nome: "Nível de ajuda",
    rota: "/estudar",
    alvo: "[data-ajuda='nivel']",
  },
  confira: {
    nome: "Confira a IA",
    rota: "/confira",
    alvo: "main h1",
    menu: "[data-tour='confira']",
  },
  painel: {
    nome: "Painel",
    rota: "/painel",
    alvo: "main h1",
    menu: "[data-tour='painel']",
  },
  conquistas: {
    nome: "Conquistas",
    rota: "/painel",
    alvo: "[data-ajuda='conquistas']",
    semAlvo:
      "As conquistas aparecem no Painel depois que você resolve a primeira pergunta.",
  },
  semana: {
    nome: "Últimos 7 dias",
    rota: "/painel",
    alvo: "[data-ajuda='semana']",
    semAlvo:
      "O gráfico da semana aparece no Painel depois da primeira pergunta.",
  },
  apagar: {
    nome: "Apagar histórico",
    rota: "/painel",
    alvo: "[data-ajuda='apagar']",
    semAlvo: "Ainda não tem nada salvo para apagar.",
  },
  sobre: {
    nome: "Sobre",
    rota: "/sobre",
    alvo: "main h1",
    menu: "[data-tour='sobre']",
  },
  acessibilidade: {
    nome: "Acessibilidade",
    rota: null,
    alvo: "[data-tour='acessibilidade']",
  },
};
export const IDS_DESTINOS = Object.keys(DESTINOS);

// ---------- normalização ----------
export const normalizar = (t) =>
  String(t ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}#+\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

// ---------- respostas prontas ----------
// destino + acao: "abrir" leva até lá; "mostrar" aponta com o balão; sem acao vira botão.
export const RESPOSTAS = [
  {
    id: "oi",
    gatilho:
      /^(oi+|ola|e ai|eai|eae|opa|bom dia|boa tarde|boa noite|salve|hey|hello|hi+|hey there|good (morning|afternoon|evening)|yo)\b/,
    texto:
      "E aí! Sou o Parafuso. Pode perguntar qualquer coisa sobre o site: como funciona, onde fica cada parte, como ligar a leitura em voz alta…",
  },
  {
    id: "valeu",
    gatilho:
      /^(obrigad|valeu|vlw|brigad|tmj|show|top|massa|thanks|thank you|thx|cool|awesome|great)/,
    texto: "Tamo junto! Se travar em alguma coisa do site, é só chamar.",
  },
  {
    id: "quem",
    gatilho:
      /(quem (e|eh) voce|quem e vc|seu nome|parafuso|voce e uma ia|vc e uma ia|robozinho|who are you|your name|are you an ai|are you a bot|little robot)/,
    texto:
      "Sou o Parafuso, o robozinho da manutenção daqui. Eu explico o site e te levo até as partes dele. Para estudar, o lugar é o Estudar: lá a ajuda vem em dicas, sem entregar a resposta.",
  },
  {
    id: "como-funciona",
    gatilho:
      /(como (o site )?funciona|como (eu )?(uso|usar|mexo)|o que (e|eh) (esse|este|o) site|pra que serve|para que serve|o que (da|posso) (pra |para )?fazer|how (does )?((the|this) )?(site|website|this) works?|how do i use|what is this (site|website)|what (is it|s it) for|what can i do)/,
    texto:
      "É simples: você escolhe uma pergunta, escreve o seu chute primeiro e só depois pede dica. As dicas vêm aos poucos e a resposta fica lacrada até o fim. O site confere a sua tentativa sem entregar a resposta.",
    destino: "como-funciona",
  },
  {
    id: "resposta",
    gatilho:
      /(resposta.*(lacrad|trancad|bloquead|escondid|aparece|liber|abr)|(ver|abrir|abro|vejo|mostrar) a resposta|cade a resposta|lacre|answer.*(locked|sealed|hidden|unlock|open|show)|(see|open|show) the answer|where is the answer|seal)/,
    texto:
      "A resposta fica lacrada para você tentar primeiro. Ela libera depois das dicas: no Fácil, depois da primeira; no Médio, depois de todas; no Difícil, depois das duas que existem.",
    destino: "nivel",
  },
  {
    id: "dicas",
    gatilho: /(\bdicas?\b|\bhints?\b|\btips?\b)/,
    texto:
      "As dicas abrem uma de cada vez, só quando você pede. Depois de abrir, dá para ocultar de novo para tentar sem olhar. O Painel conta quantas você usou.",
    destino: "estudar",
  },
  {
    id: "nivel",
    gatilho:
      /(nivel|niveis|facil|medio|dificil|dificuldade|level|easy|medium|hard|difficulty)/,
    texto:
      "O nível de ajuda muda quanta ajuda o site dá. Fácil: pistas mais diretas e a resposta abre cedo. Médio: pistas curtas. Difícil: só duas dicas e nenhuma pista de conteúdo. Dá para trocar quando quiser.",
    destino: "nivel",
  },
  {
    id: "conferir",
    gatilho:
      /(confer(ir|e|encia)|corrig|verific|como (eu )?sei se acertei|acertei|gemini|a ia (confere|corrige)|check(ing)? my (answer|attempt)|how (does|is) (it|my answer) checked|verif|how do i know if i got it|got it right|does the ai (check|correct))/,
    texto:
      "Quando você clica em “Conferir minha resposta”, primeiro o próprio site confere. Se ele não tiver certeza, chama a IA (Gemini), que diz se você está no caminho, mas nunca entrega a resposta.",
  },
  {
    id: "livre",
    gatilho:
      /(minha (propria )?pergunta|pergunta livre|outra duvida|nao (esta|tem) (na lista|aqui)|escrever (uma )?pergunta|perguntar (outra|qualquer) coisa|my own question|free question|another (question|doubt)|not (on|in) the list|write (a|my) question|ask (something|anything) else)/,
    texto:
      "No Estudar, lá embaixo, tem “Outra dúvida”: você escreve a sua pergunta e o site te ajuda com dicas de método, sem dar a resposta pronta.",
    destino: "livre",
    acao: "mostrar",
  },
  {
    id: "programacao",
    gatilho:
      /(programa|codigo|python|javascript|\bjs\b|typescript|\bts\b|html|css|c\+\+|c#|\bc\b|programming|coding|code|java ?script)/,
    texto:
      "Tem uma área de programação no Estudar, com 5 perguntas de cada linguagem: HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal e Assembly.",
    destino: "programacao",
  },
  {
    id: "confira",
    gatilho:
      /(confira a ia|achar o erro|erro da ia|ia erra|cacar|caca ao erro|check the ai|find the (error|mistake)|ai (error|mistake)|spot the)/,
    texto:
      "No Confira a IA o jogo vira: a IA responde uma pergunta e uma das frases está errada. Você acha qual. São 4 rodadas.",
    destino: "confira",
  },
  {
    id: "conquistas",
    gatilho:
      /(conquista|medalha|trofeu|emblema|achievement|badge|trophy|medal)/,
    texto:
      "As conquistas ficam no Painel. São 7, e cada uma é um marco, tipo resolver sem abrir dica.",
    destino: "conquistas",
  },
  {
    id: "painel",
    gatilho:
      /(painel|progresso|placar|estatistica|desempenho|meus resultados|historico|quanto (eu )?acertei|dashboard|progress|score|stats|statistics|performance|my results|history|how many did i get)/,
    texto:
      "O Painel mostra quantas você resolveu sozinho, quantas precisou de dica ou da resposta, os últimos 7 dias, as matérias e as conquistas.",
    destino: "painel",
  },
  {
    id: "apagar",
    gatilho:
      /(apagar|zerar|resetar|limpar|recomecar do zero|comecar do zero|delete|erase|reset|clear|start (over|from scratch))/,
    texto:
      "No fim do Painel tem o botão “Apagar histórico”. Ele apaga tudo o que foi salvo neste navegador.",
    destino: "apagar",
    acao: "mostrar",
  },
  {
    id: "dados",
    gatilho:
      /(dados|privacidade|salv|guard|login|logar|conta|cadastr|senha|outro (celular|computador)|sincroniz|data|privacy|saved|stored|log ?in|sign ?(in|up)|account|password|another (phone|computer|device)|sync)/,
    texto:
      "Não tem login: o seu progresso fica salvo só neste navegador, ninguém mais vê. Por isso, em outro aparelho ou em aba anônima ele não aparece.",
  },
  {
    id: "voz",
    gatilho:
      /(\bvoz\b|falar|ouvir|em voz alta|narra|ditar|microfone|leitor de tela|leitura|cego|deficien|nao enxergo|baixa visao|\bvoice\b|speak|listen|read (aloud|out loud)|narrat|dictat|microphone|screen reader|blind|visually impaired|can t see|low vision)/,
    texto:
      "No botão Acessibilidade, no topo, dá para ligar comandos de voz, narrar tudo em voz alta, ler ao passar o mouse, ouvir a página inteira e escolher a voz e a velocidade (até 5×).",
    destino: "acessibilidade",
    acao: "mostrar",
  },
  {
    id: "acessibilidade",
    gatilho:
      /(acessibilidade|letra (maior|grande|pequena)|aumentar (a )?(letra|fonte|texto)|contraste|animac|daltoni|teclado|atalho|accessibility|(bigger|larger|smaller) (text|font|letters)|zoom|contrast|animation|color ?blind|keyboard|shortcut|dark mode|theme)/,
    texto:
      "No botão Acessibilidade, no topo, tem tema claro ou escuro, texto maior, alto contraste, menos animação, a lista de atalhos de teclado e as opções de voz.",
    destino: "acessibilidade",
    acao: "mostrar",
  },
  {
    id: "tour",
    gatilho:
      /(tour|tutorial|introducao|passo a passo do site|me explica o site|primeiros passos|walkthrough|introduction|step by step|explain the site|getting started)/,
    texto: "Bora! Vou te mostrar o site de novo, balão por balão.",
    destino: "tour",
  },
  {
    id: "trabalho",
    gatilho:
      /(trabalho|faculdade|univille|grupo|quem fez|quem criou|apresentacao|pesquisa|\bihc\b|entrevista|project|college|university|team|who made|who created|presentation|research|\bhci\b|interview)/,
    texto:
      "O site é o protótipo do trabalho “Desinteligência Humana”, de Interação Humano-Computador da Univille. A página Sobre conta a pesquisa, os dados e quem fez.",
    destino: "sobre",
  },
  {
    id: "celular",
    gatilho:
      /(celular|mobile|tablet|ipad|android|iphone|smartphone|app\b|aplicativo|instalar|phone|cell ?phone|install|\bapp\b)/,
    texto:
      "Funciona sim, direto no navegador do celular, sem instalar nada. Só lembra: o progresso fica salvo no aparelho em que você estudou.",
  },
  {
    id: "gratis",
    gatilho:
      /(gratis|gratuito|pago|pagar|preco|custa|assinatura|plano|free|paid|price|cost|subscription|plan)/,
    texto:
      "É de graça e sem cadastro. É um protótipo de trabalho da faculdade.",
  },
  {
    id: "ia",
    gatilho:
      /(usa (ia|inteligencia)|tem ia|qual ia|que ia|chatgpt|gpt|inteligencia artificial|use ai|uses ai|which ai|what ai|artificial intelligence)/,
    texto:
      "A conferência das tentativas usa o Gemini, do Google, mas com regras para nunca entregar a resposta. As dicas foram escritas por Thiago W. A ideia é a IA te ajudar a pensar, não pensar por você.",
  },
  {
    id: "erro",
    gatilho:
      /(bug|deu erro|nao (funciona|carrega|abre)|travou|quebrou|bugou|broken|error on the site|doesn t (work|load|open)|not working|crashed|bugged)/,
    texto:
      "Poxa! Tenta recarregar a página (Ctrl+Shift+R). Se a conferência disser que está sem IA agora, use as dicas e o botão “Acho que acertei”.",
  },
  {
    id: "segredo",
    gatilho: /(segredo|easter|konami|escondid|surpresa|secret|hidden|surprise)/,
    texto:
      "Não conta pra ninguém… mas o robô do início não gosta de muito clique. E dizem que ele dança se você souber o código certo. ↑↑↓↓…",
  },
];

// ---------- intenção de ir/mostrar um lugar ----------
const PEDE_ABRIR =
  /^(abr(e|ir|a)|vai|va|ir|vamos|bora|leva|me leva|entra|entrar|quero (ir|ver|abrir|entrar)|acessa|acessar|navega|open|go to|take me|bring me|i want to (go|see|open)|navigate|let s go)\b/;
const PEDE_MOSTRAR =
  /(\bonde\b|cade|me mostra|mostra|mostre|como (chego|acho|encontro|vou)|caminho|\bwhere\b|show me|how do i (get|find)|the way to)/;
const LUGARES = [
  [/(como funciona|how it works)/, "como-funciona"],
  [/(conquista|medalha|trofeu|achievement|badge|trophy)/, "conquistas"],
  [/(apagar|zerar|limpar|delete|erase|reset|clear)/, "apagar"],
  [/(ultimos 7 dias|semana|grafico|last 7 days|week|chart)/, "semana"],
  [
    /(pergunta livre|minha (propria )?pergunta|outra duvida|my own question|free question)/,
    "livre",
  ],
  [/(programa|codigo|coding|code)/, "programacao"],
  [/(nivel|dificuldade|level|difficulty)/, "nivel"],
  [
    /(acessibilidade|\bvoz\b|leitura|contraste|letra|accessibility|voice|contrast|dark mode|theme)/,
    "acessibilidade",
  ],
  [/(confira|erro da ia|check the ai|ai mistake)/, "confira"],
  [/(painel|progresso|placar|dashboard|progress|score)/, "painel"],
  [/(sobre|pesquisa|trabalho|grupo|about|research|project|team)/, "sobre"],
  [/(inicio|home|pagina inicial|comeco|start page|main page)/, "inicio"],
  [/(estud|pergunta|exercicio|questao|study|question|exercise)/, "estudar"],
];

export function acharLugar(t) {
  const n = normalizar(t);
  for (const [re, id] of LUGARES) if (re.test(n)) return id;
  return null;
}

// ---------- fora do assunto ----------
// Coisas que não são sobre o site. Não vão para a IA.
// Perguntas pessoais ou de opinião para o Parafuso: fora, antes de tudo.
const PESSOAL =
  /(seu time|time do coracao|torce|voce (gosta|acha|prefere|curte|ja|tem|e (feliz|real|humano))|sua (opiniao|cor|comida|musica)|o que voce acha|conselho|me (conta|fala) (uma|um|sobre voce)|your (favorite|favourite|team|opinion)|do you (like|love|think|prefer|have feelings)|are you (happy|real|human|alive)|what do you think|advice|tell me (a|an|about yourself))/;

const FORA =
  /(receita|cozinh|ovo|bolo|comida|frit|assar|redac|escrev(e|a|er) (um|uma|meu|minha|o|a)|traduz|resum(e|a|ir|o) |poema|poesia|musica|letra da|piada|historinha|conto|horoscopo|signo|namor|futebol|jogo do|aposta|bet\b|clima|tempo amanha|previsao|noticia|politic|eleic|presidente|bitcoin|cripto|invest|dieta|treino|academia|remedio|doenca|sintoma|filme|serie|anime|netflix|carro|viagem|hotel|preco|comprar|vender|email|curriculo|codigo (em|de|que|pra|para)|programa (em|de|que|pra|para)|faz (um|uma|o meu|a minha)|cria (um|uma)|gera (um|uma)|me (de|da|diz|fala) (um|uma) (ideia|sugestao|nome)|chatgpt|finja|role ?play|recipe|cook|egg|cake|food|fry|bake|essay|write (me )?(a|an|my)|translate|summar|poem|song|lyrics|joke|story|horoscope|zodiac|dating|girlfriend|boyfriend|soccer|football|bet\b|weather|forecast|news|politic|election|president|crypto|invest|diet|workout|gym|medicine|disease|symptom|movie|series|netflix|car\b|travel|hotel|buy|sell|email|resume|cv\b|write (code|a program)|make (a|an|me)|create (a|an)|generate|give me (a|an) (idea|suggestion|name)|pretend|role ?play)/;

// Parece dúvida de estudo (conta, "o que é", "quem foi"…): o site ajuda nisso, mas no Estudar.
const ESTUDO =
  /(quanto (e|eh|da|vale)|\d+\s*[-+*/x^]\s*\d+|calcul|resolv|equac|formula|qual (e|eh|foi) (a|o) (capital|resposta|resultado|valor|significado|formula)|quem (foi|descobriu|inventou|escreveu)|o que (e|eh|foi|significa|sao) (?!o site|esse site|este site|o pensa|o painel|o confira|o nivel|a dica|as dicas)|explica (o que|como|por que|porque)|por que (o|a|os|as) (?!site|resposta|dica)|como (se )?(calcula|faz a conta|resolve)|me (ajuda|ajude) (com|na|no|a fazer) (a |o |minha |meu )?(licao|tarefa|dever|prova|exercicio|trabalho de|atividade)|\b(fotossintese|segunda guerra|revolucao|teorema|derivada|integral|verbo|sujeito|oracao)\b|how much is|what is \d|solve|equation|formula|what (is|was) the (capital|answer|result|value|meaning)|who (was|discovered|invented|wrote)|what (is|are|does) (?!the site|this site|the dashboard|the level|a hint|hints)|explain (what|how|why)|why (do|does|is|are) (?!the site|the answer|hints)|how (do you|to) (calculate|solve)|help (me )?(with|on) (my )?(homework|test|exam|exercise|assignment)|photosynthesis|world war|revolution|theorem|derivative|integral)/;

export function classificarLocal(texto) {
  const n = normalizar(texto);
  if (!n) return { tipo: "vazio" };
  if (PESSOAL.test(n)) return { tipo: "fora" };

  const resposta = RESPOSTAS.find((r) => r.gatilho.test(n));
  const lugar = acharLugar(n);
  const querAbrir = PEDE_ABRIR.test(n);
  const querMostrar = PEDE_MOSTRAR.test(n);

  // "abre o painel", "onde fica as conquistas?"
  if (lugar && (querAbrir || querMostrar) && !ESTUDO.test(n))
    return {
      tipo: "lugar",
      destino: lugar,
      acao: querAbrir ? "abrir" : "mostrar",
    };
  if (resposta && !ESTUDO.test(n)) return { tipo: "pronta", resposta };
  if (ESTUDO.test(n)) return { tipo: "estudo" };
  if (FORA.test(n)) return { tipo: "fora" };
  if (resposta) return { tipo: "pronta", resposta };
  return { tipo: "ia" }; // não deu para saber aqui: a IA decide (com as regras)
}

export const MENSAGEM_FORA =
  "Aqui eu só tiro dúvidas sobre o Pensa Primeiro: como funciona, onde fica cada coisa, acessibilidade… Para outros assuntos, não consigo ajudar. 😉";

export const MENSAGEM_ESTUDO =
  "Isso parece uma dúvida de estudo! Aqui no chat eu só falo do site, mas no Estudar você escreve essa pergunta e eu te ajudo a chegar na resposta com dicas, do seu jeito.";

// Roteiro curto do site para a IA (o mínimo para responder certo sem gastar muito).
export const ROTEIRO = `Pensa Primeiro: site de estudos para estudantes de 15 a 25 anos. Protótipo do trabalho "Desinteligência Humana" (Interação Humano-Computador, Univille). Ideia: a IA ajuda a pensar, não a copiar.
Páginas (menu no topo):
- Início: o que é o site e como funciona.
- Estudar: escolher uma pergunta (matérias da escola ou programação: HTML, CSS, Python, JS, TS, C, C++, C#, COBOL, Pascal, Assembly; 5 perguntas por linguagem) ou escrever a própria ("Outra dúvida"). Passos: escrever a tentativa → conferir → dicas aos poucos → resposta lacrada até o fim. Nível de ajuda: Fácil (pistas diretas, resposta abre após a 1ª dica), Médio (pistas curtas, resposta após todas as dicas), Difícil (2 dicas, sem pistas de conteúdo). Conferência: primeiro o verificador do site; se precisar, a IA Gemini, que nunca entrega a resposta. Dá para ocultar as dicas, trocar de pergunta e refazer. Ctrl+Enter confere.
- Confira a IA: 4 rodadas; a IA responde e uma frase está errada; achar qual (teclas 1 a 4).
- Painel: resultados (sozinho, com dicas, precisou da resposta, travou), últimos 7 dias, por matéria, níveis usados, últimas perguntas, senso crítico, 7 conquistas, botão Apagar histórico.
- Sobre: a pesquisa, dados, matriz CSD, autor, referências e a apresentação.
- Botão Acessibilidade (topo): comandos de voz, narrar tudo, ler ao passar o mouse, ouvir a página inteira, escolher voz (vozes neurais do site, até 5×) e velocidade, texto maior, alto contraste, menos animação, atalhos, tour do Parafuso.
- Sem login: o progresso fica só no navegador da pessoa.
- O site NÃO tem: modo escuro, app para instalar, login, chat com professor, ranking entre alunos, notificações.
- Você é o Parafuso, o robozinho da manutenção, que também guia o tour.`;
