// Falas do Parafuso nos tours. Tom: leve e de igual para igual (público de 15 a 25 anos),
// sem enrolar: cada balão explica uma coisa só.

export const TOUR_GERAL = [
  {
    titulo: "E aí! Eu sou o Parafuso.",
    texto:
      "Sou o robozinho da manutenção daqui. Vou te mostrar o site em uns 30 segundos, mais rápido que um story. Bora?",
    botao: "Bora!",
  },
  {
    alvo: "[data-tour='estudar']",
    titulo: "Aqui você estuda de verdade",
    texto:
      "Escolhe uma pergunta, escreve o seu chute e só depois pede dica. A resposta fica lacrada até o fim. Nada de spoiler.",
  },
  {
    alvo: "[data-tour='confira']",
    titulo: "Caça ao erro da IA",
    texto:
      "Aqui o jogo vira: a IA responde e você descobre onde ela errou. Spoiler: ela erra mais do que parece.",
  },
  {
    alvo: "[data-tour='painel']",
    titulo: "O seu placar",
    texto:
      "Quantas você resolveu sozinho, quantas precisou de dica e as conquistas. Fica tudo só no seu navegador, ninguém mais vê.",
  },
  {
    alvo: "[data-tour='acessibilidade']",
    titulo: "Do seu jeito",
    texto:
      "Prefere falar em vez de digitar? Ouvir em vez de ler? Aqui tem comandos de voz, leitura em voz alta, letra maior e menos animação. E dá para me chamar de novo por aqui.",
  },
  {
    alvo: "svg.robo",
    titulo: "Esse é o chefe",
    texto:
      "Ele guarda o cartão da resposta e foge de quem tenta pegar. Só não clica demais nele… quem conserta depois sou eu.",
    humor: "preocupado",
  },
  {
    titulo: "Pronto, é isso!",
    texto:
      "A regra é uma só: pensa primeiro. Errar faz parte, eu tô aqui pra isso.",
    acoes: [
      { rotulo: "Começar a estudar", href: "/estudar" },
      { rotulo: "Explorar sozinho" },
    ],
  },
];

export const TOUR_ESTUDO = [
  {
    alvo: "[data-tour='enunciado']",
    titulo: "Primeiro, a pergunta",
    texto: "Lê com calma. Se preferir, aperta “Ouvir” que eu leio pra você.",
  },
  {
    alvo: "[data-tour='tentativa']",
    titulo: "O seu chute vai aqui",
    texto:
      "Escreve o que você acha, mesmo sem certeza. Se preferir, aperta “Falar a resposta” e fala. Ninguém vai te julgar, eu juro.",
  },
  {
    alvo: "[data-tour='nivel']",
    titulo: "Quanta ajuda você quer?",
    texto:
      "Fácil dá pistas mais diretas. Difícil é pra quem curte um desafio. Dá para trocar quando quiser.",
  },
  {
    alvo: "[data-tour='conferir']",
    titulo: "Escreveu? Confere!",
    texto:
      "Primeiro o site confere sozinho; se precisar, chama a IA. Ela nunca entrega a resposta, só diz se você tá no caminho.",
  },
  {
    alvo: "[data-tour='dica']",
    titulo: "Travou?",
    texto:
      "Pede uma dica. Elas vêm de pouquinho em pouquinho, pra você chegar lá por conta própria.",
    botao: "Entendi, bora!",
  },
];

// Escolher a pergunta (lista do Estudar)
export const TOUR_ESCOLHER = [
  {
    alvo: "[data-ajuda='nivel']",
    titulo: "Antes de tudo: quanta ajuda?",
    texto:
      "Escolhe o nível aqui. Dá para mudar depois, até no meio de uma pergunta.",
  },
  {
    alvo: "[data-ajuda='escola']",
    titulo: "Matérias da escola",
    texto:
      "Matemática, Biologia, Português, Física, Química… Toca numa pergunta para começar.",
  },
  {
    alvo: "[data-ajuda='programacao']",
    titulo: "Curte código?",
    texto:
      "Aqui tem HTML, CSS, Python, JavaScript, TypeScript, C, C++ e C#. Mesma regra: você tenta primeiro.",
  },
  {
    alvo: "[data-ajuda='livre']",
    titulo: "Sua própria dúvida",
    texto:
      "Não achou a pergunta que queria? Escreve a sua aqui e eu te ajudo com dicas de método.",
    botao: "Bora!",
  },
];

// Painel de dicas (a primeira vez que a pessoa chega nas dicas)
export const TOUR_DICAS = [
  {
    alvo: "[data-ler='dicas']",
    titulo: "As dicas moram aqui",
    texto:
      "Elas começam fechadas. Cada uma abre só quando você pede, uma de cada vez.",
  },
  {
    alvo: "[data-tour='abrir-dica']",
    titulo: "Pediu, abriu",
    texto:
      "Esse botão abre a próxima dica. Tenta pensar um pouquinho antes de apertar, combinado?",
  },
  {
    alvo: "[data-tour='resposta']",
    titulo: "A resposta lacrada",
    texto:
      "Ela só libera depois das dicas. Se abrir, tudo bem: fica registrado no seu painel.",
  },
  {
    alvo: "[data-tour='tentativa']",
    titulo: "Corrige e confere de novo",
    texto:
      "Leu a dica? Ajusta a sua tentativa aqui do lado e confere outra vez. Dá para falar a resposta também.",
    botao: "Entendi!",
  },
];

// Confira a IA
export const TOUR_CONFIRA = [
  {
    alvo: "[data-tour='pergunta-aluno']",
    titulo: "Um aluno perguntou…",
    texto:
      "…e a IA respondeu. Parece certo, né? Spoiler: tem uma frase errada.",
  },
  {
    alvo: "[data-tour='frases']",
    titulo: "Caça ao erro",
    texto: "Toca na frase que está errada. Pode usar as teclas 1 a 4 também.",
  },
  {
    alvo: "[data-tour='voz-confira']",
    titulo: "Ou responde falando",
    texto:
      "Aperta aqui e fala o número da frase, tipo “frase dois”, ou um pedaço dela.",
  },
  {
    alvo: "[data-tour='placar']",
    titulo: "O placar",
    texto: "São 4 rodadas. Dá para ir e voltar entre elas quando quiser.",
    botao: "Bora caçar!",
  },
];

// Painel (só aparece quando já tem algo para mostrar)
export const TOUR_PAINEL = [
  {
    alvo: "[data-tour='resumo']",
    titulo: "Seus números",
    texto:
      "Quantas perguntas você estudou, dias seguidos e quantas dicas usa em média.",
  },
  {
    alvo: "[data-ajuda='resultados']",
    titulo: "Como você resolveu",
    texto:
      "Sozinho, com dicas, precisando da resposta… A meta é ver a parte do “sozinho” crescer.",
  },
  {
    alvo: "[data-ajuda='conquistas']",
    titulo: "Conquistas",
    texto: "Uns marcos para comemorar. Quantas você já pegou?",
  },
  {
    alvo: "[data-ajuda='apagar']",
    titulo: "Quer recomeçar?",
    texto:
      "Aqui apaga tudo o que ficou salvo neste navegador. Só aperta se tiver certeza!",
    botao: "Valeu, Parafuso!",
  },
];
