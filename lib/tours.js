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
    texto: "Aqui o jogo vira: a IA responde e você descobre onde ela errou. Spoiler: ela erra mais do que parece.",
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
    texto: "A regra é uma só: pensa primeiro. Errar faz parte, eu tô aqui pra isso.",
    acoes: [{ rotulo: "Começar a estudar", href: "/estudar" }, { rotulo: "Explorar sozinho" }],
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
      "Escreve o que você acha, mesmo sem certeza. Se não quiser digitar, usa o “Ditar” e fala. Ninguém vai te julgar, eu juro.",
  },
  {
    alvo: "[data-tour='nivel']",
    titulo: "Quanta ajuda você quer?",
    texto: "Fácil dá pistas mais diretas. Difícil é pra quem curte um desafio. Dá para trocar quando quiser.",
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
    texto: "Pede uma dica. Elas vêm de pouquinho em pouquinho, pra você chegar lá por conta própria.",
    botao: "Entendi, bora!",
  },
];
