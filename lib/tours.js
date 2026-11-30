// Falas do Parafuso nos tours. Tom: leve e de igual para igual (público de 15 a 25 anos),
// sem enrolar: cada balão explica uma coisa só.

// Passos que apontam para os links do topo: no celular eles ficam dentro do menu
// hambúrguer, então o Parafuso abre o menu só se precisar (seNecessario).
const NO_MENU = { abrir: "menu", seNecessario: true };

const PASSOS_SITE = [
  {
    alvo: "[data-tour='estudar']",
    ...NO_MENU,
    titulo: "Aqui você estuda de verdade",
    texto:
      "Escolhe uma pergunta, escreve o seu chute e só depois pede dica. A resposta fica lacrada até o fim. Nada de spoiler.",
  },
  {
    alvo: "[data-tour='confira']",
    ...NO_MENU,
    titulo: "Caça ao erro da IA",
    texto:
      "Aqui o jogo vira: a IA responde e você descobre onde ela errou. Spoiler: ela erra mais do que parece.",
  },
  {
    alvo: "[data-tour='painel']",
    ...NO_MENU,
    titulo: "O seu placar",
    texto:
      "Quantas você resolveu sozinho, quantas precisou de dica e as conquistas. Fica tudo só no seu navegador, ninguém mais vê.",
  },
];

const PASSOS_TOPO = [
  {
    alvo: "[data-tour='tema']",
    titulo: "Dia ou noite?",
    texto: "Esse sol vira lua: troca entre o tema claro e o escuro num toque.",
  },
  {
    alvo: "[data-tour='hamburguer']",
    titulo: "O menu de tudo",
    texto:
      "Aqui ficam as páginas, o idioma, o tema, a acessibilidade e os meus tours. Quando estiver perdido, começa por aqui.",
  },
  {
    alvo: "[data-tour='acessibilidade']",
    titulo: "Do seu jeito",
    texto:
      "Prefere falar em vez de digitar? Ouvir em vez de ler? Aqui tem comandos de voz, leitura em voz alta, letra maior e menos animação.",
  },
  {
    alvo: "[data-tour='ajuda-botao']",
    titulo: "Ficou com dúvida?",
    texto:
      "Esse botão abre um chat comigo para dúvidas sobre o site. Dá para arrastar ele para onde for melhor pra você.",
  },
];

export const TOUR_GERAL = [
  {
    titulo: "E aí! Eu sou o Parafuso.",
    texto:
      "Sou o robozinho da manutenção daqui. Vou te mostrar o site em uns 30 segundos, mais rápido que um story. Bora?",
    botao: "Bora!",
  },
  ...PASSOS_SITE,
  ...PASSOS_TOPO,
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
      "A regra é uma só: pensa primeiro. Errar faz parte, eu tô aqui pra isso. Quer ver tudo, nos mínimos detalhes? Tem o mega tour.",
    acoes: [
      { rotulo: "Começar a estudar", href: "/estudar" },
      { rotulo: "Ver o mega tour", tour: "mega" },
      { rotulo: "Explorar sozinho" },
    ],
  },
];

// Tour completo do painel de Acessibilidade: o Parafuso abre o painel e passa por cada opção
const A11Y = { abrir: "acessibilidade" };
const PASSOS_ACESSIBILIDADE = [
  {
    alvo: "[data-tour='acessibilidade']",
    titulo: "O painel de acessibilidade",
    texto:
      "Vou abrir esse botão e te mostrar cada opção. São várias, então bora com calma.",
  },
  {
    alvo: "[data-tour='a11y-comandos']",
    ...A11Y,
    titulo: "Comandos de voz",
    texto:
      "Liga e é só falar: o nome de um botão aperta o botão, “estudar” abre a página, “descer” rola. Diga “ajuda” para ver a lista.",
  },
  {
    alvo: "[data-tour='a11y-narrar']",
    ...A11Y,
    titulo: "Narrar tudo",
    texto:
      "Eu leio sozinho o que aparece na tela: página nova, resultado da conferência, dicas e os meus balões.",
  },
  {
    alvo: "[data-tour='a11y-mouse']",
    ...A11Y,
    titulo: "Ler ao passar o mouse",
    texto:
      "Passou o mouse (ou o Tab) em cima, eu falo o que é: o nome, se é botão ou link e se está ligado ou não.",
  },
  {
    alvo: "[data-tour='a11y-ouvir']",
    ...A11Y,
    titulo: "Ouvir a página inteira",
    texto:
      "Leio do começo ao fim, destacando cada trecho e rolando a tela junto. O Esc para.",
  },
  {
    alvo: "[data-tour='a11y-voz']",
    ...A11Y,
    titulo: "Escolha a minha voz",
    texto:
      "As vozes do Pensa Primeiro são neurais e soam como gente. Escolhe uma e aperta “Testar”.",
  },
  {
    alvo: "[data-tour='a11y-ritmo']",
    ...A11Y,
    titulo: "Rápido ou devagar",
    texto:
      "A velocidade vai de 0,5× até 5×. Quem usa leitor de tela costuma ouvir bem rápido, então pode acelerar sem dó.",
  },
  {
    alvo: "[data-tour='a11y-tema']",
    ...A11Y,
    titulo: "Tema",
    texto:
      "Automático segue o seu aparelho. Ou escolhe o claro ou o escuro de vez.",
  },
  {
    alvo: "[data-tour='a11y-idioma']",
    ...A11Y,
    titulo: "Português ou inglês",
    texto: "O site inteiro troca de idioma, até eu e a minha voz.",
  },
  {
    alvo: "[data-tour='a11y-tamanho']",
    ...A11Y,
    titulo: "Letra maior",
    texto: "Três tamanhos de texto. A página toda acompanha.",
  },
  {
    alvo: "[data-tour='a11y-contraste']",
    ...A11Y,
    titulo: "Alto contraste",
    texto: "Cores mais fortes e links sublinhados, para enxergar melhor.",
  },
  {
    alvo: "[data-tour='a11y-calmo']",
    ...A11Y,
    titulo: "Menos animação",
    texto:
      "Se o movimento incomoda, isso para as animações do site e dos robôs (eu inclusive, prometo ficar quietinho).",
  },
  {
    alvo: "[data-tour='a11y-parafuso']",
    ...A11Y,
    titulo: "Eu, explicando as telas",
    texto:
      "Na primeira vez em cada tela, eu apareço para explicar. Se não quiser, desliga aqui.",
  },
  {
    alvo: "[data-tour='a11y-atalhos']",
    ...A11Y,
    titulo: "Atalhos de teclado",
    texto: "Dá para usar o site todo pelo teclado. Aqui estão os atalhos.",
  },
  {
    alvo: "[data-tour='a11y-rodape']",
    ...A11Y,
    titulo: "Me chamar de novo",
    texto:
      "Esqueceu alguma coisa? Daqui você me chama para o tour quando quiser.",
  },
];

export const TOUR_ACESSIBILIDADE = [
  ...PASSOS_ACESSIBILIDADE,
  {
    titulo: "Prontinho!",
    texto:
      "Agora você conhece toda a acessibilidade do site. Configura do seu jeito, que eu lembro de tudo.",
    botao: "Valeu, Parafuso!",
  },
];

// Mega tour: o site, o topo, o menu por dentro, a acessibilidade inteira e o chat
const MENU = { abrir: "menu" };
export const TOUR_MEGA = [
  {
    titulo: "Mega tour, bora!",
    texto:
      "Vou te mostrar tudo: as páginas, o menu, cada opção de acessibilidade e o chat. Pega um café (ou um suco).",
    botao: "Bora!",
  },
  ...PASSOS_SITE,
  {
    alvo: "[data-tour='sobre']",
    ...NO_MENU,
    titulo: "A pesquisa",
    texto:
      "O Sobre conta de onde veio o site: os dados, as entrevistas e quem fez.",
  },
  ...PASSOS_TOPO,
  {
    alvo: "[data-tour='menu-paginas']",
    ...MENU,
    titulo: "Dentro do menu: as páginas",
    texto:
      "Todas as páginas, com uma frase sobre cada uma. A que está aberta fica marcada.",
  },
  {
    alvo: "[data-tour='menu-idioma']",
    ...MENU,
    titulo: "Idioma",
    texto: "Português ou inglês, num toque.",
  },
  {
    alvo: "[data-tour='menu-tema']",
    ...MENU,
    titulo: "Tema",
    texto: "Claro, escuro ou automático (segue o seu aparelho).",
  },
  {
    alvo: "[data-tour='menu-tours']",
    ...MENU,
    titulo: "Os meus tours",
    texto:
      "O tour da tela em que você está, o da acessibilidade e este aqui, o mega. Volte sempre!",
  },
  ...PASSOS_ACESSIBILIDADE,
  {
    alvo: "svg.robo",
    titulo: "E o chefe",
    texto:
      "Tem segredo escondido nele… Tenta girar o mouse em volta da cabeça dele. Só não conta que fui eu que falei.",
    humor: "preocupado",
  },
  {
    titulo: "Você viu TUDO!",
    texto: "Agora você sabe mais do site do que eu. Quase. Bora estudar?",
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
      "Escolhe a linguagem aqui: HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal ou Assembly. Cinco perguntas de cada, e a mesma regra: você tenta primeiro.",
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
