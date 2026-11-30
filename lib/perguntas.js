// Perguntas de exemplo com dicas escritas à mão (simulam a IA no protótipo).
// Para ligar uma IA de verdade depois, basta gerar estes mesmos campos numa
// rota em app/api/ (a chave da API fica no servidor, nunca aqui).

// area: "escola" (padrão) ou "programacao". codigo: trecho mostrado num bloco de código.
export const perguntas = [
  {
    id: "porcentagem",
    materia: "Matemática",
    enunciado:
      "Uma camiseta custava R$\u00a080 e entrou em promoção com 25% de desconto. Quanto ela custa agora?",
    dicas: [
      "Desconto em porcentagem é uma parte do preço original. Que parte de 100 é 25?",
      "25% é o mesmo que 1/4. Descubra quanto é 1/4 de R$\u00a080 e pense no que fazer com esse valor.",
      "1/4 de 80 é 20, então o desconto é de R$\u00a020. O preço novo é o original menos o desconto: 80 − 20.",
    ],
    resposta: "R$\u00a060.",
    en: {
      materia: "Math",
      enunciado:
        "A T-shirt cost R$\u00a080 and went on sale with a 25% discount. How much does it cost now?",
      dicas: [
        "A percentage discount is a part of the original price. What part of 100 is 25?",
        "25% is the same as 1/4. Find 1/4 of R$\u00a080 and think about what to do with that amount.",
        "1/4 of 80 is 20, so the discount is R$\u00a020. The new price is the original minus the discount: 80 − 20.",
      ],
      resposta: "R$\u00a060.",
    },
  },
  {
    id: "fotossintese",
    materia: "Biologia",
    enunciado:
      "Por que uma planta deixada num quarto escuro por muitos dias começa a morrer?",
    dicas: [
      "Pense em como a planta produz o próprio alimento. Do que esse processo precisa?",
      "A fotossíntese transforma água e gás carbônico em glicose, mas precisa de uma fonte de energia. Qual falta no quarto escuro?",
      "Sem luz não há fotossíntese, então a planta não produz glicose. Ela gasta as reservas na respiração até que acabem.",
    ],
    resposta:
      "Porque sem luz ela não faz fotossíntese, não produz alimento (glicose) e consome as reservas até morrer.",
    en: {
      materia: "Biology",
      enunciado:
        "Why does a plant left in a dark room for many days start to die?",
      dicas: [
        "Think about how the plant makes its own food. What does that process need?",
        "Photosynthesis turns water and carbon dioxide into glucose, but it needs a source of energy. Which one is missing in the dark room?",
        "Without light there is no photosynthesis, so the plant doesn't make glucose. It uses up its reserves through respiration until they run out.",
      ],
      resposta:
        "Because without light it can't do photosynthesis, so it doesn't make food (glucose) and uses up its reserves until it dies.",
    },
  },
  {
    id: "crase",
    materia: "Português",
    enunciado: 'Qual está certa: "Vou à escola" ou "Vou a escola"? Por quê?',
    dicas: [
      'A crase aparece quando duas coisas se juntam. Quais duas palavras "a" podem estar se encontrando aí?',
      'Quem vai, vai A algum lugar (preposição). Agora teste: "escola" aceita o artigo "a"? Troque por uma palavra masculina, como "colégio", e veja o que acontece.',
      'Com palavra masculina fica "vou AO colégio": preposição "a" + artigo "o". Com "escola", que é feminina, fica preposição "a" + artigo "a", e isso vira "à".',
    ],
    resposta:
      '"Vou à escola", porque há a preposição "a" (ir a) + o artigo "a" (a escola).',
    en: {
      materia: "English",
      enunciado:
        'Which is right: "The dog wagged its tail" or "The dog wagged it\'s tail"? Why?',
      dicas: [
        "The two words sound the same. Try reading the apostrophe version out loud as two words.",
        '"It\'s" is a contraction. Expand it: does "The dog wagged it is tail" make sense?',
        '"It\'s" always means "it is" or "it has". When you want to say the tail belongs to the dog (possessive), you use "its", with no apostrophe.',
      ],
      resposta:
        '"The dog wagged its tail", because "its" is the possessive; "it\'s" means "it is".',
    },
  },
  {
    id: "velocidade",
    materia: "Física",
    enunciado:
      "Um ônibus percorre 150 km em 2 horas. Qual foi a velocidade média dele?",
    dicas: [
      "Velocidade média relaciona duas grandezas que aparecem no enunciado. Quais são elas?",
      "Velocidade média é a distância dividida pelo tempo. Monte a conta com os valores que você tem.",
      "150 km ÷ 2 h: em cada hora o ônibus anda, em média, a metade da distância total.",
    ],
    resposta: "75 km/h.",
    en: {
      materia: "Physics",
      enunciado: "A bus travels 150 km in 2 hours. What was its average speed?",
      dicas: [
        "Average speed relates two quantities that appear in the question. Which ones?",
        "Average speed is distance divided by time. Set up the calculation with the values you have.",
        "150 km ÷ 2 h: in each hour the bus travels, on average, half the total distance.",
      ],
      resposta: "75 km/h.",
    },
  },
  {
    id: "gelo",
    materia: "Química",
    enunciado:
      "Por que o gelo boia na água, se os dois são feitos da mesma substância?",
    dicas: [
      "Algo boia quando é menos denso que o líquido em que está. O que isso diz sobre o gelo?",
      "Mesma massa, volume diferente: ao congelar, a água ocupa mais ou menos espaço? Pense na garrafa que estoura no congelador.",
      "No gelo, as moléculas se organizam num cristal com espaços vazios, presas por ligações de hidrogênio. Isso aumenta o volume e diminui a densidade.",
    ],
    resposta:
      "Porque o gelo é menos denso que a água líquida: ao congelar, as moléculas formam uma estrutura com espaços vazios e ocupam mais volume.",
    en: {
      materia: "Chemistry",
      enunciado:
        "Why does ice float on water, if both are made of the same substance?",
      dicas: [
        "Something floats when it is less dense than the liquid it's in. What does that say about ice?",
        "Same mass, different volume: when water freezes, does it take up more or less space? Think of a bottle bursting in the freezer.",
        "In ice, the molecules arrange themselves in a crystal with empty spaces, held by hydrogen bonds. That increases the volume and lowers the density.",
      ],
      resposta:
        "Because ice is less dense than liquid water: when it freezes, the molecules form a structure with empty spaces and take up more volume.",
    },
  },
  {
    id: "familia-real",
    materia: "História",
    enunciado:
      "Por que a chegada da família real portuguesa, em 1808, foi importante para o Brasil?",
    dicas: [
      "Pense no que muda quando a sede de um império passa a ficar dentro da colônia.",
      "Logo na chegada vieram medidas econômicas e novas instituições. Lembre do comércio com outros países e do que foi criado no Rio de Janeiro.",
      "A abertura dos portos acabou com a exclusividade de Portugal no comércio, e surgiram o Banco do Brasil, a Imprensa Régia e escolas. Em 1815 o Brasil virou Reino Unido a Portugal.",
    ],
    resposta:
      "Porque o Brasil deixou de ser só colônia: os portos foram abertos, surgiram instituições (Banco do Brasil, Imprensa Régia) e o país foi elevado a Reino Unido, um passo para a independência em 1822.",
    en: {
      materia: "History",
      enunciado:
        "Why was the arrival of the Portuguese royal family in 1808 important for Brazil?",
      dicas: [
        "Think about what changes when the seat of an empire moves inside the colony.",
        "Right after they arrived came economic measures and new institutions. Remember trade with other countries and what was created in Rio de Janeiro.",
        "Opening the ports ended Portugal's trade monopoly, and the Bank of Brazil, the Royal Press and schools were created. In 1815 Brazil became a United Kingdom with Portugal.",
      ],
      resposta:
        "Because Brazil stopped being just a colony: the ports were opened, institutions appeared (Bank of Brazil, Royal Press) and the country was raised to a United Kingdom, a step toward independence in 1822.",
    },
  },
  // ---------- Programação ----------
  {
    id: "html-link",
    area: "programacao",
    materia: "HTML",
    enunciado:
      "Qual tag cria um link para outra página, e qual atributo guarda o endereço do link?",
    dicas: [
      "Links aparecem em quase todo site. Pense na tag que existe desde os primeiros sites e tem uma letra só.",
      "A tag vem de “anchor” (âncora). O endereço vai num atributo cujo nome é a sigla de “hypertext reference”.",
      'O link fica assim: <a href="pagina.html">Ir</a>. A tag é a e o atributo é href.',
    ],
    resposta:
      'A tag <a>, com o atributo href. Exemplo: <a href="pagina.html">Ir</a>.',
    en: {
      enunciado:
        "Which tag creates a link to another page, and which attribute holds the link's address?",
      dicas: [
        "Links are on almost every website. Think of the tag that has existed since the first websites and has a single letter.",
        "The tag comes from “anchor”. The address goes in an attribute whose name is short for “hypertext reference”.",
        'A link looks like this: <a href="page.html">Go</a>. The tag is a and the attribute is href.',
      ],
      resposta:
        'The <a> tag, with the href attribute. Example: <a href="page.html">Go</a>.',
    },
  },
  {
    id: "css-espacos",
    area: "programacao",
    materia: "CSS",
    enunciado: "Qual a diferença entre margin e padding no CSS?",
    dicas: [
      "Imagine uma caixa com borda. Um dos espaços fica do lado de dentro da borda e o outro, do lado de fora.",
      "Teste: coloque uma cor de fundo no elemento. Qual dos dois espaços fica pintado junto com o fundo?",
      "O padding fica dentro da borda (e recebe o fundo). A margin fica fora da borda, afastando os outros elementos.",
    ],
    resposta:
      "O padding é o espaço interno, entre o conteúdo e a borda. A margin é o espaço externo, entre a borda e os outros elementos.",
    en: {
      enunciado: "What is the difference between margin and padding in CSS?",
      dicas: [
        "Picture a box with a border. One of the spaces is inside the border and the other is outside.",
        "Try it: give the element a background color. Which of the two spaces gets painted along with the background?",
        "Padding is inside the border (and gets the background). Margin is outside the border, pushing other elements away.",
      ],
      resposta:
        "Padding is the inner space, between the content and the border. Margin is the outer space, between the border and other elements.",
    },
  },
  {
    id: "python-range",
    area: "programacao",
    materia: "Python",
    enunciado: "O que este código Python imprime?",
    codigo: "for i in range(3):\n    print(i)",
    dicas: [
      "O for repete o print uma vez para cada número que o range gera.",
      "O range(3) gera 3 números. Em que número ele começa a contar?",
      "range(3) gera 0, 1 e 2: começa no 0 e para antes do 3.",
    ],
    resposta:
      "0, 1 e 2, um por linha. O range(3) começa no 0 e para antes do 3.",
    en: {
      enunciado: "What does this Python code print?",
      dicas: [
        "The for loop repeats the print once for each number range produces.",
        "range(3) produces 3 numbers. Which number does it start counting from?",
        "range(3) produces 0, 1 and 2: it starts at 0 and stops before 3.",
      ],
      resposta:
        "0, 1 and 2, one per line. range(3) starts at 0 and stops before 3.",
    },
  },
  {
    id: "js-soma",
    area: "programacao",
    materia: "JavaScript",
    enunciado: "O que este código JavaScript mostra no console?",
    codigo: 'console.log("5" + 3);',
    dicas: [
      "Olhe com atenção os dois valores: um deles está entre aspas.",
      "Em JavaScript, quando um dos lados do + é texto (string), o + não soma: ele junta.",
      '"5" + 3 vira "5" + "3", que dá o texto "53".',
    ],
    resposta:
      '"53". Como o 5 está entre aspas, ele é texto, e o + junta os dois em vez de somar.',
    en: {
      enunciado: "What does this JavaScript code show in the console?",
      dicas: [
        "Look closely at the two values: one of them is in quotes.",
        "In JavaScript, when one side of + is text (a string), + doesn't add: it joins.",
        '"5" + 3 becomes "5" + "3", which gives the text "53".',
      ],
      resposta:
        '"53". Since the 5 is in quotes, it is text, and + joins the two instead of adding.',
    },
  },
  {
    id: "ts-tipo",
    area: "programacao",
    materia: "TypeScript",
    enunciado: "O que acontece quando o TypeScript verifica este código?",
    codigo: 'let idade: number = 20;\nidade = "vinte";',
    dicas: [
      "Leia a primeira linha: o que o “: number” diz sobre a variável?",
      'O TypeScript confere se cada valor combina com o tipo declarado. "vinte" está entre aspas: é de que tipo?',
      'idade foi declarada como number, e "vinte" é uma string. O TypeScript aponta um erro de tipo antes mesmo de rodar.',
    ],
    resposta:
      'Dá erro de tipo: idade foi declarada como number e não pode receber a string "vinte".',
    en: {
      enunciado: "What happens when TypeScript checks this code?",
      codigo: 'let age: number = 20;\nage = "twenty";',
      dicas: [
        "Read the first line: what does “: number” say about the variable?",
        'TypeScript checks whether each value matches the declared type. "twenty" is in quotes: what type is it?',
        'age was declared as number, and "twenty" is a string. TypeScript reports a type error before the code even runs.',
      ],
      resposta:
        'A type error: age was declared as number and cannot receive the string "twenty".',
    },
  },
  {
    id: "c-divisao",
    area: "programacao",
    materia: "C",
    enunciado: "O que este código em C imprime?",
    codigo: 'int a = 7, b = 2;\nprintf("%d", a / b);',
    dicas: [
      "Repare no tipo de a e b. O que o tipo int consegue guardar?",
      "Em C, dividir um int por outro int dá um int: a parte depois da vírgula é jogada fora.",
      "7 / 2 seria 3,5, mas como é divisão inteira, sobra só o 3.",
    ],
    resposta:
      "3. Como a e b são int, a divisão é inteira e a parte decimal é descartada.",
    en: {
      enunciado: "What does this C code print?",
      dicas: [
        "Notice the type of a and b. What can the int type hold?",
        "In C, dividing an int by another int gives an int: the part after the decimal point is thrown away.",
        "7 / 2 would be 3.5, but since it's integer division, only 3 is left.",
      ],
      resposta:
        "3. Since a and b are int, the division is integer division and the decimal part is discarded.",
    },
  },
  {
    id: "cpp-resto",
    area: "programacao",
    materia: "C++",
    enunciado: "O que este código C++ imprime?",
    codigo: "std::cout << 17 % 5;",
    dicas: [
      "O % não é a divisão comum. Ele devolve outra coisa da divisão.",
      "Faça a conta armada: 17 dividido por 5. O % quer saber o que sobra.",
      "17 = 5 × 3 + 2. O % devolve o resto, que é 2.",
    ],
    resposta: "2, que é o resto da divisão de 17 por 5 (17 = 5 × 3 + 2).",
    en: {
      enunciado: "What does this C++ code print?",
      dicas: [
        "% is not regular division. It returns something else from the division.",
        "Do the long division: 17 divided by 5. % wants to know what is left over.",
        "17 = 5 × 3 + 2. % returns the remainder, which is 2.",
      ],
      resposta:
        "2, which is the remainder of 17 divided by 5 (17 = 5 × 3 + 2).",
    },
  },
  {
    id: "csharp-x",
    area: "programacao",
    materia: "C#",
    enunciado: "Qual o valor de x no final deste código C#?",
    codigo: "int x = 10;\nx += 5;\nx *= 2;",
    dicas: [
      "As linhas rodam de cima para baixo, e cada uma usa o valor que x tem naquele momento.",
      "x += 5 é o mesmo que x = x + 5. E x *= 2 é o mesmo que x = x * 2.",
      "x começa em 10, vira 15 na segunda linha e 30 na terceira.",
    ],
    resposta: "30: x começa em 10, vira 15 (10 + 5) e depois 30 (15 × 2).",
    en: {
      enunciado: "What is the value of x at the end of this C# code?",
      dicas: [
        "The lines run from top to bottom, and each one uses the value x has at that moment.",
        "x += 5 is the same as x = x + 5. And x *= 2 is the same as x = x * 2.",
        "x starts at 10, becomes 15 on the second line and 30 on the third.",
      ],
      resposta: "30: x starts at 10, becomes 15 (10 + 5) and then 30 (15 × 2).",
    },
  },
];

// Dicas de método para quando o aluno traz a própria pergunta.
// Sem uma IA de verdade, o protótipo não sabe a resposta, então ensina o caminho.
export const DICAS_GERAIS = [
  "Reescreva a pergunta com as suas palavras. O que exatamente ela pede: um número, uma explicação ou uma escolha?",
  "Liste o que o enunciado já te dá e o que você já sabe sobre o assunto. Qual conceito da matéria tem a ver com isso?",
  "Tente um caso mais simples ou um exemplo parecido que você já viu em aula. Depois volte e compare com a sua tentativa.",
];

export function perguntaLivre(enunciado) {
  return {
    id: "livre",
    materia: "Pergunta livre",
    enunciado,
    dicas: DICAS_GERAIS,
    resposta: null,
  };
}

export const areaDe = (p) => p.area ?? "escola";

export function buscarPergunta(id) {
  return perguntas.find((p) => p.id === id);
}

/** A pergunta no idioma pedido (o português é o original; o id não muda). */
export const perguntaNoIdioma = (p, idioma) =>
  idioma === "en" && p.en ? { ...p, ...p.en } : p;
