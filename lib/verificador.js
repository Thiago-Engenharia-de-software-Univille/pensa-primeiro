import { perguntas } from "./perguntas.js";

// Verificador das respostas das perguntas de exemplo.
// Não é uma IA: procura na tentativa os pontos principais da resposta (números,
// palavras-chave) e devolve "certo", "quase" (com o que falta) ou "errado".
// Por ser simples, pode se enganar; por isso a tela também oferece "Acho que acertei".
// As palavras-chave valem em português e em inglês; as mensagens ficam em português e
// são traduzidas na tela (lib/i18n/en.js).

// minúsculas e sem acentos, para comparar palavras
const normalizar = (texto) =>
  texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// todos os números citados no texto ("R$ 60,00" → 60)
function numeros(texto) {
  return (texto.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) =>
    Number(n.replace(",", ".")),
  );
}

const tem = (texto, n) => numeros(texto).includes(n);

const certo = (mensagem) => ({ status: "certo", mensagem });
const quase = (mensagem) => ({ status: "quase", mensagem });
const errado = (mensagem) => ({ status: "errado", mensagem });

const regras = {
  porcentagem(t) {
    if (tem(t, 60))
      return certo("R$ 60. A conta fecha: 80 menos o desconto de 20.");
    if (tem(t, 20))
      return quase(
        "Você achou o valor do desconto (R$ 20). Falta tirar ele do preço original.",
      );
    if (tem(t, 55) || tem(t, 25))
      return errado(
        "Cuidado: 25% não é o mesmo que R$ 25. Descubra quanto é 25% de 80 antes de subtrair.",
      );
    return errado(
      "Ainda não bate. Calcule quanto vale o desconto e depois o preço que sobra.",
    );
  },

  velocidade(t) {
    if (tem(t, 75)) return certo("75 km/h: 150 km divididos por 2 horas.");
    if (tem(t, 300))
      return errado(
        "Parece que você multiplicou. Pense assim: em uma hora, quantos quilômetros ele anda?",
      );
    return errado("Ainda não bate. Que conta junta a distância e o tempo?");
  },

  fotossintese(t) {
    const n = normalizar(t);
    const luz = /\b(luz|claridade|sol|light|sun|sunlight)\b/.test(n);
    const processo =
      /fotossintese|alimento|glicose|energia|acucar|comida|photosynth|food|glucose|energy|sugar/.test(
        n,
      );
    if (luz && processo)
      return certo(
        "Sem luz não há fotossíntese, e sem ela a planta não produz o próprio alimento.",
      );
    if (luz)
      return quase(
        "Isso, a falta de luz é a causa. Agora explique o que a luz faz pela planta.",
      );
    if (processo)
      return quase(
        "Você lembrou da fotossíntese. O que falta no quarto escuro para ela acontecer?",
      );
    if (/agua|regar|rega|water/.test(n))
      return errado(
        "A água não é o problema aqui: o quarto escuro tira outra coisa da planta.",
      );
    return errado(
      "Ainda não chegou lá. Pense no que muda para a planta quando fica no escuro.",
    );
  },

  crase(t) {
    const comCrase = /(^|[\s"'])à(?=[\s"'.,]|$)/i.test(t);
    const n = normalizar(t);
    const motivo =
      /preposi|artigo|ao colegio|masculin|a \+ a|a mais a|feminin|fusao|juncao/.test(
        n,
      );
    if (comCrase && motivo)
      return certo(
        '"Vou à escola": a preposição "a" (ir a) se junta ao artigo "a" (a escola).',
      );
    if (comCrase)
      return quase(
        'Certo, é com crase. Agora explique o porquê: o que se junta naquele "a"?',
      );
    if (/vou a escola/.test(n) && !/errad|incorret/.test(n))
      return errado(
        'Teste com uma palavra masculina: "vou ao colégio". O que isso mostra sobre "escola"?',
      );
    return errado("Ainda não. Escolha uma das duas frases e explique por quê.");
  },

  gelo(t) {
    const n = normalizar(t);
    if (
      /(menos|menor) dens|densidade (e |eh )?menor|densidade mais baixa|less dense|lower density|density is lower|smaller density/.test(
        n,
      )
    )
      return certo("O gelo é menos denso que a água líquida, por isso boia.");
    if (
      /mais dens|densidade (e |eh )?maior|more dense|denser|higher density/.test(
        n,
      )
    )
      return errado("É o contrário: se o gelo fosse mais denso, afundaria.");
    if (/dens/.test(n))
      return quase(
        "Densidade é o caminho. O gelo é mais ou menos denso que a água?",
      );
    if (
      /volume|espaco|expande|dilata|cristal|hidrogenio|space|expand|crystal|hydrogen/.test(
        n,
      )
    )
      return quase(
        "Está no caminho: o gelo ocupa mais espaço. O que muda quando a mesma quantidade de matéria ocupa mais espaço?",
      );
    if (/leve|lighter|weighs less/.test(n))
      return quase(
        "Mais leve em que sentido? Um quilo de gelo pesa o mesmo que um quilo de água. Então o que é diferente entre eles?",
      );
    return errado(
      "Ainda não. Pense no que faz uma coisa boiar e outra afundar.",
    );
  },

  "familia-real"(t) {
    const n = normalizar(t);
    const pontos = [
      /porto|comercio|port|trade|commerce/,
      /banco|bank/,
      /imprensa|jornal|press|newspaper/,
      /reino unido|virou reino|elevado a reino|united kingdom|kingdom/,
      /independencia|independence/,
      /instituic|escola|faculdade|biblioteca|jardim botanico|academia|institution|school|college|library|botanical|academy/,
      /capital|sede do (imperio|reino|governo)|seat of (the )?(empire|kingdom|government)/,
    ].filter((r) => r.test(n)).length;
    if (pontos >= 2)
      return certo(
        "Você citou mudanças importantes. Foi isso que tirou o Brasil da condição de só colônia.",
      );
    if (pontos === 1)
      return quase(
        "Bom começo. Cite mais uma mudança: no comércio, nas instituições ou no status do Brasil.",
      );
    return errado(
      "Ainda não. O que mudou quando a sede do império passou a ficar no Brasil?",
    );
  },

  // ---------- Programação ----------

  "html-link"(t) {
    const n = t.toLowerCase();
    const tagA =
      /<a[\s>]|\btag\s*["'“]?a["'”]?(?![a-z])|["'“]a["'”]|\bthe\s+a\s+tag|\ban?\s+a\s+tag/.test(
        n,
      ) || /^\s*a\s*(,|e\b|and\b)/.test(n);
    const href = /href/.test(n);
    if (/<link|tag\s*link/.test(n) && !tagA)
      return errado(
        "A tag <link> liga arquivos (como o CSS) à página, mas não cria um link clicável.",
      );
    if (tagA && href)
      return certo(
        '<a href="…">: a tag <a> cria o link e o href guarda o endereço.',
      );
    if (href) return quase("O atributo está certo. E qual é a tag?");
    if (tagA)
      return quase(
        "A tag está certa. Falta dizer qual atributo guarda o endereço.",
      );
    return errado("Ainda não. Pense na tag mais curta do HTML.");
  },

  "css-espacos"(t) {
    const dentro =
      /dentro|intern|entre o conteudo e a borda|inside|inner|between the content and the border/;
    const fora =
      /fora|extern|entre (os )?elementos|vizinh|outros elementos|outside|outer|between elements|other elements|neighbo/;
    // olha cada trecho da frase separado por pontuação ou "e"/"já"
    // (corta antes de tirar os acentos, senão o "é" vira "e" e a frase quebra no lugar errado)
    const trechos = t
      .toLowerCase()
      .split(/[.;,]| e | já | ja | and | while | whereas /)
      .map(normalizar);
    const sobre = (palavra) =>
      trechos.filter((s) => s.includes(palavra)).join(" ");
    const pad = sobre("padding");
    const mar = sobre("margin");
    if (dentro.test(pad) && fora.test(mar))
      return certo(
        "Isso: padding é o espaço de dentro da borda, margin é o de fora.",
      );
    if (fora.test(pad) && dentro.test(mar))
      return errado(
        "Está trocado. Coloque um fundo colorido e veja qual espaço fica pintado.",
      );
    if (dentro.test(pad) || fora.test(mar))
      return quase("Uma das partes está certa. Falta explicar a outra.");
    return errado(
      "Ainda não. Pense numa caixa com borda: um espaço fica de um lado da borda, o outro, do outro lado.",
    );
  },

  "python-range"(t) {
    const zero = tem(t, 0);
    const um = tem(t, 1);
    const dois = tem(t, 2);
    const tres = tem(t, 3);
    if (zero && um && dois && !tres)
      return certo("0, 1 e 2: o range(3) começa no 0 e para antes do 3.");
    if (zero && um && dois && tres)
      return quase("Quase! Confira se o último número entra ou não.");
    if (um && dois && tres)
      return errado("Confira em que número o range começa a contar.");
    return errado(
      "Ainda não. Quantas vezes o print roda, e com quais valores?",
    );
  },

  "js-soma"(t) {
    if (tem(t, 53))
      return certo('"53": com texto no meio, o + junta em vez de somar.');
    if (tem(t, 8))
      return errado(
        "Repare nas aspas em volta do 5: ele é um número ou um texto?",
      );
    return errado(
      "Ainda não. Olhe com atenção os dois valores que estão sendo somados.",
    );
  },

  "ts-tipo"(t) {
    const n = normalizar(t);
    const erro =
      /erro|nao (compila|pode|aceita|deixa|funciona|permite)|invalid|falha|reclama|error|doesn t compile|won t compile|not allowed|can t|cannot|fail|complain/.test(
        n,
      );
    const motivo =
      /tipo|string|texto|number|numero|declarad|type|text|declared/.test(n);
    if (erro && motivo)
      return certo('Isso: idade é number, então não aceita a string "vinte".');
    if (erro) return quase("Isso, dá erro. Consegue dizer por quê?");
    if (
      /funciona|vira vinte|passa a valer|aceita|normal|works|becomes twenty|accepts|fine/.test(
        n,
      )
    )
      return errado(
        "Repare no que vem depois dos dois-pontos na primeira linha.",
      );
    return errado(
      "Ainda não. O que o TypeScript confere antes de rodar o código?",
    );
  },

  "c-divisao"(t) {
    if (tem(t, 3.5))
      return quase(
        "Quase! Repare no tipo das variáveis: um int guarda casas decimais?",
      );
    if (tem(t, 3))
      return certo("3: divisão entre ints descarta a parte decimal.");
    return errado(
      "Ainda não. Faça a conta 7 / 2 e depois pense no tipo das variáveis.",
    );
  },

  "cpp-resto"(t) {
    if (tem(t, 2))
      return certo("2: o % devolve o resto da divisão (17 = 5 × 3 + 2).");
    if (tem(t, 3) || tem(t, 3.4))
      return errado(
        "O % não devolve o resultado da divisão. Pense em outra coisa que a conta armada mostra.",
      );
    return errado("Ainda não. Faça a conta armada de 17 dividido por 5.");
  },

  "csharp-x"(t) {
    if (tem(t, 30)) return certo("30: x vira 15 e depois 30.");
    if (tem(t, 15)) return quase("Você fez a segunda linha. Falta a última.");
    if (tem(t, 20))
      return errado(
        "Cada linha usa o valor que x já tem. Faça uma linha de cada vez.",
      );
    return errado(
      "Ainda não. Siga as linhas de cima para baixo, anotando o valor de x.",
    );
  },
};

// Regra simples escrita na própria pergunta (campo "confere" em lib/perguntas.js):
// - aceita: todas as expressões batem → "certo";
// - parcial: alguma bate → "quase";
// - nada bate → null, e a IA confere (o verificador não arrisca dizer "errado").
function regraDaPergunta(perguntaId) {
  const p = perguntas.find((q) => q.id === perguntaId);
  return p?.confere ?? null;
}

function conferirSimples({ aceita = [], parcial = [] }, tentativa) {
  const n = normalizar(tentativa);
  const bate = (re) => re.test(n) || re.test(tentativa.toLowerCase());
  if (aceita.length && aceita.every(bate))
    return certo("Isso mesmo! A sua resposta confere.");
  if (parcial.some(bate) || aceita.some(bate))
    return quase(
      "Está no caminho, mas ainda falta uma parte. Releia a pergunta e complete a resposta.",
    );
  return null;
}

export function podeVerificar(perguntaId) {
  return perguntaId in regras || !!regraDaPergunta(perguntaId);
}

// Em inglês, a pergunta de crase vira "its / it's" (ver lib/perguntas.js)
const regrasEn = {
  crase(t) {
    const n = t.toLowerCase();
    const escolheuIts =
      /\bits tail\b|\bits\b(?!')/.test(n) && !/it['’]s tail/.test(n);
    const motivo =
      /possess|belong|owner|it is|it has|contraction|apostrophe/.test(n);
    if (escolheuIts && motivo)
      return certo(
        '"Its tail": "its" é o possessivo; "it\'s" quer dizer "it is".',
      );
    if (escolheuIts)
      return quase(
        'Isso, é "its". Agora explique o porquê: o que o apóstrofo indica?',
      );
    if (/it['’]s tail/.test(n))
      return errado(
        'Leia "it\'s" como duas palavras: "it is tail" faz sentido?',
      );
    return errado("Ainda não. Escolha uma das duas frases e explique por quê.");
  },
};

export function verificar(perguntaId, tentativa, idioma = "pt") {
  if (idioma === "en" && regrasEn[perguntaId])
    return regrasEn[perguntaId](tentativa);
  if (regras[perguntaId]) return regras[perguntaId](tentativa);
  const regra = regraDaPergunta(perguntaId);
  return regra ? conferirSimples(regra, tentativa) : null;
}
