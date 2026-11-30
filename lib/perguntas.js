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
  // ---------- Matemática ----------
  {
    id: "mat-fracao",
    materia: "Matemática",
    enunciado: "Quanto é 3/4 de 200?",
    dicas: [
      "“3/4 de” quer dizer: divide em 4 partes iguais e pega 3 delas.",
      "Primeiro descubra quanto vale 1/4 de 200.",
      "1/4 de 200 é 50. Agora pegue 3 dessas partes.",
    ],
    resposta: "150: 1/4 de 200 é 50, e 3 × 50 = 150.",
    confere: {
      aceita: [/(?<![\d.,])150(?![\d.,])/],
      parcial: [/(?<![\d.,])50(?![\d.,])/],
    },
    en: {
      materia: "Math",
      enunciado: "What is 3/4 of 200?",
      dicas: [
        "“3/4 of” means: split into 4 equal parts and take 3 of them.",
        "First find out what 1/4 of 200 is.",
        "1/4 of 200 is 50. Now take 3 of those parts.",
      ],
      resposta: "150: 1/4 of 200 is 50, and 3 × 50 = 150.",
    },
  },
  {
    id: "mat-equacao",
    materia: "Matemática",
    enunciado: "Resolva a equação: 2x + 6 = 20. Quanto vale x?",
    dicas: [
      "A ideia é deixar o x sozinho de um lado do igual.",
      "Primeiro tire o 6 dos dois lados. Depois resolva o 2x.",
      "2x = 14. Que número vezes 2 dá 14?",
    ],
    resposta: "x = 7: 2x = 20 − 6 = 14, e 14 ÷ 2 = 7.",
    confere: {
      aceita: [/(?<![\d.,])7(?![\d.,])/],
      parcial: [/(?<![\d.,])14(?![\d.,])/],
    },
    en: {
      materia: "Math",
      enunciado: "Solve the equation: 2x + 6 = 20. What is x?",
      dicas: [
        "The idea is to get x alone on one side of the equals sign.",
        "First subtract 6 from both sides. Then deal with the 2x.",
        "2x = 14. What number times 2 gives 14?",
      ],
      resposta: "x = 7: 2x = 20 − 6 = 14, and 14 ÷ 2 = 7.",
    },
  },
  {
    id: "mat-area",
    materia: "Matemática",
    enunciado:
      "Um terreno retangular tem 12 m de frente e 8 m de fundo. Qual é a área dele?",
    dicas: [
      "Área é o espaço de dentro, não a medida da volta (isso é o perímetro).",
      "A área do retângulo é a base vezes a altura.",
      "12 × 8 = …, em metros quadrados.",
    ],
    resposta: "96 m²: área do retângulo = 12 × 8.",
    confere: { aceita: [/(?<![\d.,])96(?![\d.,])/] },
    en: {
      materia: "Math",
      enunciado:
        "A rectangular lot is 12 m wide and 8 m deep. What is its area?",
      dicas: [
        "Area is the space inside, not the distance around (that's the perimeter).",
        "The area of a rectangle is base times height.",
        "12 × 8 = …, in square meters.",
      ],
      resposta: "96 m²: area of the rectangle = 12 × 8.",
    },
  },
  {
    id: "mat-media",
    materia: "Matemática",
    enunciado: "Ana tirou 6, 8 e 7 nas provas. Qual é a média dela?",
    dicas: [
      "A média junta todas as notas e divide igualmente.",
      "Some as três notas e divida pela quantidade de provas.",
      "6 + 8 + 7 = 21. Agora divida por 3.",
    ],
    resposta: "7: (6 + 8 + 7) ÷ 3 = 21 ÷ 3 = 7.",
    confere: {
      aceita: [/(?<![\d.,])7(?![\d.,])/],
      parcial: [/(?<![\d.,])21(?![\d.,])/],
    },
    en: {
      materia: "Math",
      enunciado: "Ana scored 6, 8 and 7 on her tests. What is her average?",
      dicas: [
        "The average puts all the scores together and splits them equally.",
        "Add the three scores and divide by the number of tests.",
        "6 + 8 + 7 = 21. Now divide by 3.",
      ],
      resposta: "7: (6 + 8 + 7) ÷ 3 = 21 ÷ 3 = 7.",
    },
  },
  // ---------- Biologia ----------
  {
    id: "bio-mitocondria",
    materia: "Biologia",
    enunciado:
      "Qual organela da célula faz a respiração celular, produzindo a energia que a célula usa?",
    dicas: [
      "Ela costuma ser chamada de “usina de energia” da célula.",
      "Ela usa glicose e oxigênio para liberar energia.",
      "O nome começa com “mito”.",
    ],
    resposta:
      "A mitocôndria, que faz a respiração celular e libera energia (ATP).",
    confere: { aceita: [/mitoc/] },
    en: {
      materia: "Biology",
      enunciado:
        "Which organelle carries out cellular respiration, producing the energy the cell uses?",
      dicas: [
        "It's often called the cell's “powerhouse”.",
        "It uses glucose and oxygen to release energy.",
        "Its name starts with “mito”.",
      ],
      resposta:
        "The mitochondrion, which carries out cellular respiration and releases energy (ATP).",
    },
  },
  {
    id: "bio-dna",
    materia: "Biologia",
    enunciado:
      "Nas células dos animais e das plantas, onde fica guardada a maior parte do DNA?",
    dicas: [
      "Essas células são eucariontes: têm uma estrutura que separa o material genético do resto.",
      "Essa estrutura fica no centro da célula e controla o que ela faz.",
      "É o núcleo.",
    ],
    resposta: "No núcleo da célula.",
    confere: { aceita: [/nucleo|nucleus/] },
    en: {
      materia: "Biology",
      enunciado: "In animal and plant cells, where is most of the DNA stored?",
      dicas: [
        "These cells are eukaryotes: they have a structure that keeps the genetic material apart from the rest.",
        "That structure sits in the center of the cell and controls what it does.",
        "It's the nucleus.",
      ],
      resposta: "In the cell's nucleus.",
    },
  },
  {
    id: "bio-hemacias",
    materia: "Biologia",
    enunciado:
      "Qual é a principal função das hemácias (glóbulos vermelhos) do sangue?",
    dicas: [
      "Pense no que o corpo precisa receber em cada célula, o tempo todo, a partir dos pulmões.",
      "Elas têm hemoglobina, uma proteína que se liga a um gás.",
      "Elas levam esse gás dos pulmões para o resto do corpo.",
    ],
    resposta:
      "Transportar oxigênio dos pulmões para o corpo (com a hemoglobina).",
    confere: {
      aceita: [/oxig|oxygen/],
      parcial: [/transport|carreg|lev|carry|gas/],
    },
    en: {
      materia: "Biology",
      enunciado: "What is the main job of red blood cells?",
      dicas: [
        "Think about what every cell in the body needs all the time, coming from the lungs.",
        "They contain hemoglobin, a protein that binds to a gas.",
        "They carry that gas from the lungs to the rest of the body.",
      ],
      resposta: "Carrying oxygen from the lungs to the body (with hemoglobin).",
    },
  },
  {
    id: "bio-vacina",
    materia: "Biologia",
    enunciado: "Como uma vacina protege o corpo contra uma doença?",
    dicas: [
      "A vacina apresenta ao corpo uma versão enfraquecida, morta ou um pedaço do causador da doença.",
      "Qual sistema do corpo reage a isso?",
      "O sistema imunológico produz anticorpos e guarda “memória” para reagir rápido depois.",
    ],
    resposta:
      "Ela ensina o sistema imunológico a reconhecer o agente da doença: o corpo produz anticorpos e guarda memória para reagir rápido.",
    confere: {
      aceita: [/anticorp|antibod|imun|immun|defesa|defens|memoria|memory/],
    },
    en: {
      materia: "Biology",
      enunciado: "How does a vaccine protect the body against a disease?",
      dicas: [
        "A vaccine shows the body a weakened, dead or partial version of what causes the disease.",
        "Which body system reacts to that?",
        "The immune system makes antibodies and keeps a “memory” to react fast later.",
      ],
      resposta:
        "It teaches the immune system to recognize the disease agent: the body makes antibodies and keeps a memory to react fast.",
    },
  },
  // ---------- Português (em inglês, viram dúvidas parecidas de inglês) ----------
  {
    id: "port-mas-mais",
    materia: "Português",
    enunciado:
      'Complete: "Eu queria ir à festa, ___ choveu." É "mas" ou "mais"? Por quê?',
    dicas: [
      "Uma das palavras indica quantidade (o contrário de “menos”). A outra liga ideias.",
      "Troque por “porém”: se a frase continuar com sentido, a palavra certa é a que liga ideias contrárias.",
      "“Mas” indica oposição (= porém). “Mais” é quantidade.",
    ],
    resposta:
      '"Mas", porque indica oposição (dá para trocar por "porém"); "mais" é quantidade.',
    confere: {
      aceita: [
        /\bmas\b|\bbut\b/,
        /oposi|contrar|porem|contudo|entretanto|advers|contrast|opposite|however/,
      ],
      parcial: [/\bmas\b|\bbut\b/],
    },
    en: {
      materia: "English",
      enunciado:
        'Complete: "I wanted to go to the party, ___ it rained." Is it "but" or "and"? Why?',
      dicas: [
        "One of the words adds ideas together. The other shows a contrast.",
        "Wanting to go and the rain stopping you are opposite ideas.",
        "“But” shows contrast (= however). “And” just adds.",
      ],
      resposta:
        '"But", because it shows contrast (you could say "however"); "and" just adds ideas.',
    },
  },
  {
    id: "port-plural",
    materia: "Português",
    enunciado: 'Qual é o plural de "cidadão"?',
    dicas: [
      "Palavras terminadas em “ão” podem ter três plurais: “ões”, “ães” ou “ãos”.",
      "Uma dica: muitas vezes o plural é parecido com a palavra em latim. E também com “mão” → “mãos”.",
      "Cidadão segue o mesmo caminho de mão.",
    ],
    resposta: '"Cidadãos".',
    confere: { aceita: [/cidadaos|children/] },
    en: {
      materia: "English",
      enunciado: 'What is the plural of "child"?',
      dicas: [
        "Most plurals just add “s”, but some are irregular.",
        "This one is an old irregular plural, like “ox” → “oxen”.",
        "It ends in “-ren”.",
      ],
      resposta: '"Children".',
    },
  },
  {
    id: "port-sujeito",
    materia: "Português",
    enunciado:
      'Na frase "Os meninos jogaram bola no parque", qual é o sujeito?',
    dicas: [
      "O sujeito é de quem se fala, quem pratica a ação.",
      "Ache o verbo e pergunte: quem jogou?",
      "Quem jogou bola foram…",
    ],
    resposta: '"Os meninos" (quem jogou bola).',
    confere: { aceita: [/menino|boys/] },
    en: {
      materia: "English",
      enunciado:
        'In the sentence "The boys played ball in the park", what is the subject?',
      dicas: [
        "The subject is who the sentence is about, who does the action.",
        "Find the verb and ask: who played?",
        "The ones who played ball were…",
      ],
      resposta: '"The boys" (the ones who played ball).',
    },
  },
  {
    id: "port-por-que",
    materia: "Português",
    enunciado:
      'Complete: "___ você faltou à aula?" Qual se usa: "por que", "porque", "por quê" ou "porquê"?',
    dicas: [
      "A frase é uma pergunta, e a palavra está no começo.",
      "Em perguntas, no começo ou no meio, se usa a forma separada e sem acento.",
      "“Por que” separado = “por qual motivo”.",
    ],
    resposta:
      '"Por que", separado e sem acento: é uma pergunta e quer dizer "por qual motivo".',
    confere: { aceita: [/\bpor que\b|\bwhere\b/] },
    en: {
      materia: "English",
      enunciado:
        'Complete: "I don\'t know ___ to go." Is it "where", "wear" or "were"?',
      dicas: [
        "The three words sound similar, but each has a different job.",
        "One is about clothes, one is a past form of “be”, and one is about places.",
        "The sentence is about a place.",
      ],
      resposta:
        '"Where", because it\'s about a place; "wear" is for clothes and "were" is a form of "be".',
    },
  },
  // ---------- Física ----------
  {
    id: "fis-aceleracao",
    materia: "Física",
    enunciado:
      "Um carro sai do repouso e chega a 20 m/s em 4 segundos. Qual é a aceleração média?",
    dicas: [
      "Aceleração é o quanto a velocidade muda a cada segundo.",
      "Aceleração média = variação da velocidade ÷ tempo.",
      "Variou de 0 para 20 m/s em 4 s: 20 ÷ 4.",
    ],
    resposta: "5 m/s²: (20 − 0) ÷ 4.",
    confere: { aceita: [/(?<![\d.,])5(?![\d.,])/] },
    en: {
      materia: "Physics",
      enunciado:
        "A car starts from rest and reaches 20 m/s in 4 seconds. What is its average acceleration?",
      dicas: [
        "Acceleration is how much the speed changes each second.",
        "Average acceleration = change in speed ÷ time.",
        "It went from 0 to 20 m/s in 4 s: 20 ÷ 4.",
      ],
      resposta: "5 m/s²: (20 − 0) ÷ 4.",
    },
  },
  {
    id: "fis-forca",
    materia: "Física",
    enunciado:
      "Que força é preciso fazer para acelerar um objeto de 10 kg a 2 m/s²?",
    dicas: [
      "Use a 2ª lei de Newton, que liga força, massa e aceleração.",
      "F = m × a.",
      "10 × 2 = …, em newtons.",
    ],
    resposta: "20 N: F = m × a = 10 × 2.",
    confere: { aceita: [/(?<![\d.,])20(?![\d.,])/] },
    en: {
      materia: "Physics",
      enunciado: "What force is needed to accelerate a 10 kg object at 2 m/s²?",
      dicas: [
        "Use Newton's 2nd law, which links force, mass and acceleration.",
        "F = m × a.",
        "10 × 2 = …, in newtons.",
      ],
      resposta: "20 N: F = m × a = 10 × 2.",
    },
  },
  {
    id: "fis-queda",
    materia: "Física",
    enunciado:
      "No vácuo, uma pena e uma bola de ferro soltas juntas caem ao mesmo tempo. Por quê?",
    dicas: [
      "Na Terra, a pena cai devagar. O que existe aqui e não existe no vácuo?",
      "Sem ar, não há nada freando a pena.",
      "Sem resistência do ar, a gravidade dá a mesma aceleração para tudo, qualquer que seja a massa.",
    ],
    resposta:
      "Porque no vácuo não há resistência do ar, e a gravidade acelera todos os corpos igualmente, independentemente da massa.",
    confere: {
      aceita: [
        /resist|atrito|\bar\b|\bair\b|friction|drag|mesma acelera|same accel/,
      ],
      parcial: [/gravid|gravity/],
    },
    en: {
      materia: "Physics",
      enunciado:
        "In a vacuum, a feather and an iron ball dropped together fall at the same time. Why?",
      dicas: [
        "On Earth, the feather falls slowly. What's here that isn't in a vacuum?",
        "With no air, nothing is slowing the feather down.",
        "Without air resistance, gravity gives everything the same acceleration, whatever its mass.",
      ],
      resposta:
        "Because in a vacuum there's no air resistance, and gravity accelerates all bodies equally, regardless of mass.",
    },
  },
  {
    id: "fis-ohm",
    materia: "Física",
    enunciado:
      "Um resistor de 4 Ω é percorrido por uma corrente de 3 A. Qual é a tensão nele?",
    dicas: [
      "Use a lei de Ohm, que liga tensão, resistência e corrente.",
      "U = R × i.",
      "4 × 3 = …, em volts.",
    ],
    resposta: "12 V: U = R × i = 4 × 3.",
    confere: { aceita: [/(?<![\d.,])12(?![\d.,])/] },
    en: {
      materia: "Physics",
      enunciado:
        "A current of 3 A flows through a 4 Ω resistor. What is the voltage across it?",
      dicas: [
        "Use Ohm's law, which links voltage, resistance and current.",
        "V = R × I.",
        "4 × 3 = …, in volts.",
      ],
      resposta: "12 V: V = R × I = 4 × 3.",
    },
  },
  // ---------- Química ----------
  {
    id: "qui-agua",
    materia: "Química",
    enunciado:
      "Qual é a fórmula da água, e quantos átomos de cada elemento ela tem?",
    dicas: [
      "A água é formada por hidrogênio e oxigênio.",
      "A fórmula mostra os símbolos dos elementos e, embaixo, quantos átomos de cada.",
      "São dois de hidrogênio para um de oxigênio.",
    ],
    resposta: "H₂O: dois átomos de hidrogênio e um de oxigênio.",
    confere: {
      aceita: [/h\s*2\s*o|h₂o|(2|dois|two) (atomos de )?(h\b|hidrog|hydrog)/],
      parcial: [/hidrog|hydrog|oxig|oxygen/],
    },
    en: {
      materia: "Chemistry",
      enunciado:
        "What is the formula for water, and how many atoms of each element does it have?",
      dicas: [
        "Water is made of hydrogen and oxygen.",
        "The formula shows the element symbols and, below them, how many atoms of each.",
        "Two hydrogen for one oxygen.",
      ],
      resposta: "H₂O: two hydrogen atoms and one oxygen atom.",
    },
  },
  {
    id: "qui-ph",
    materia: "Química",
    enunciado: "Uma solução com pH 3 é ácida, neutra ou básica?",
    dicas: [
      "A escala de pH vai de 0 a 14.",
      "O pH 7 é neutro. Abaixo e acima dele, as soluções são diferentes.",
      "Abaixo de 7 é ácido; acima de 7 é básico.",
    ],
    resposta: "Ácida, porque o pH é menor que 7.",
    confere: { aceita: [/acid/] },
    en: {
      materia: "Chemistry",
      enunciado: "Is a solution with pH 3 acidic, neutral or basic?",
      dicas: [
        "The pH scale goes from 0 to 14.",
        "pH 7 is neutral. Below and above it, solutions are different.",
        "Below 7 is acidic; above 7 is basic.",
      ],
      resposta: "Acidic, because the pH is below 7.",
    },
  },
  {
    id: "qui-mistura",
    materia: "Química",
    enunciado: "Água e óleo formam uma mistura homogênea ou heterogênea?",
    dicas: [
      "Numa mistura homogênea, não dá para ver as partes separadas.",
      "Coloque óleo num copo d'água: o que você vê?",
      "Dá para ver duas camadas, uma em cima da outra.",
    ],
    resposta:
      "Heterogênea: dá para ver duas fases (o óleo fica por cima da água).",
    confere: { aceita: [/heterog/] },
    en: {
      materia: "Chemistry",
      enunciado:
        "Do water and oil make a homogeneous or a heterogeneous mixture?",
      dicas: [
        "In a homogeneous mixture, you can't see the separate parts.",
        "Pour oil into a glass of water: what do you see?",
        "You can see two layers, one on top of the other.",
      ],
      resposta:
        "Heterogeneous: you can see two phases (the oil sits on top of the water).",
    },
  },
  {
    id: "qui-ferrugem",
    materia: "Química",
    enunciado:
      "A ferrugem que aparece no ferro é uma transformação física ou química? Por quê?",
    dicas: [
      "Numa transformação física, a substância continua a mesma (como o gelo derretendo).",
      "A ferrugem ainda é ferro, ou é outra coisa?",
      "O ferro reage com o oxigênio e a água e vira óxido de ferro: uma substância nova.",
    ],
    resposta:
      "Química: o ferro reage com o oxigênio (e a água) e forma uma substância nova, o óxido de ferro.",
    confere: {
      aceita: [
        /quimic|chemical/,
        /nova|new|outra|another|oxid|reag|react|diferent/,
      ],
      parcial: [/quimic|chemical/],
    },
    en: {
      materia: "Chemistry",
      enunciado:
        "Is the rust that forms on iron a physical or a chemical change? Why?",
      dicas: [
        "In a physical change, the substance stays the same (like ice melting).",
        "Is rust still iron, or is it something else?",
        "Iron reacts with oxygen and water and becomes iron oxide: a new substance.",
      ],
      resposta:
        "Chemical: iron reacts with oxygen (and water) and forms a new substance, iron oxide.",
    },
  },
  // ---------- História ----------
  {
    id: "his-independencia",
    materia: "História",
    enunciado:
      "Em que ano o Brasil declarou independência de Portugal, e quem a proclamou?",
    dicas: [
      "Foi no começo do século XIX, poucos anos depois de a família real voltar para Portugal.",
      "Quem proclamou foi o príncipe regente, filho de D. João VI, às margens do rio Ipiranga.",
      "Foi em 7 de setembro de 1822, por D. Pedro.",
    ],
    resposta: "Em 1822 (7 de setembro), proclamada por D. Pedro I.",
    confere: { aceita: [/1822/, /pedro/], parcial: [/1822|pedro/] },
    en: {
      materia: "History",
      enunciado:
        "In what year did Brazil declare independence from Portugal, and who proclaimed it?",
      dicas: [
        "It was early in the 19th century, a few years after the royal family went back to Portugal.",
        "It was proclaimed by the prince regent, son of King João VI, on the banks of the Ipiranga river.",
        "It was on September 7, 1822, by Pedro.",
      ],
      resposta: "In 1822 (September 7), proclaimed by Pedro I.",
    },
  },
  {
    id: "his-abolicao",
    materia: "História",
    enunciado: "Qual lei acabou com a escravidão no Brasil, e em que ano?",
    dicas: [
      "Foi no fim do século XIX, pouco antes da Proclamação da República.",
      "Foi assinada pela princesa Isabel, e o nome da lei lembra ouro.",
      "Lei Áurea, 13 de maio de 1888.",
    ],
    resposta:
      "A Lei Áurea, de 1888 (13 de maio), assinada pela princesa Isabel.",
    confere: {
      aceita: [/aurea|golden/, /1888/],
      parcial: [/aurea|golden|1888|isabel/],
    },
    en: {
      materia: "History",
      enunciado: "Which law ended slavery in Brazil, and in what year?",
      dicas: [
        "It was at the end of the 19th century, shortly before the Republic was proclaimed.",
        "It was signed by Princess Isabel, and the law's name refers to gold.",
        "The Golden Law (Lei Áurea), May 13, 1888.",
      ],
      resposta:
        "The Golden Law (Lei Áurea), from 1888 (May 13), signed by Princess Isabel.",
    },
  },
  {
    id: "his-revolucao-industrial",
    materia: "História",
    enunciado: "Em que país começou a Revolução Industrial, no século XVIII?",
    dicas: [
      "Foi um país europeu com muito carvão e uma grande frota de navios.",
      "As primeiras fábricas com máquinas a vapor foram de tecido.",
      "Foi na Inglaterra (Grã-Bretanha).",
    ],
    resposta: "Na Inglaterra (Grã-Bretanha).",
    confere: {
      aceita: [
        /inglaterra|gra.?bretanha|reino unido|england|britain|united kingdom|\buk\b/,
      ],
    },
    en: {
      materia: "History",
      enunciado:
        "In which country did the Industrial Revolution begin, in the 18th century?",
      dicas: [
        "It was a European country with lots of coal and a big fleet of ships.",
        "The first factories with steam engines made cloth.",
        "It was England (Great Britain).",
      ],
      resposta: "In England (Great Britain).",
    },
  },
  {
    id: "his-republica",
    materia: "História",
    enunciado: "Em que ano foi proclamada a República no Brasil?",
    dicas: [
      "Foi no ano seguinte ao fim da escravidão (1888).",
      "Quem proclamou foi o marechal Deodoro da Fonseca.",
      "Foi em 15 de novembro de 1889.",
    ],
    resposta: "Em 1889 (15 de novembro), pelo marechal Deodoro da Fonseca.",
    confere: { aceita: [/1889/] },
    en: {
      materia: "History",
      enunciado: "In what year was the Republic proclaimed in Brazil?",
      dicas: [
        "It was the year after slavery ended (1888).",
        "It was proclaimed by Marshal Deodoro da Fonseca.",
        "It was on November 15, 1889.",
      ],
      resposta: "In 1889 (November 15), by Marshal Deodoro da Fonseca.",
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
  // ---------- HTML ----------
  {
    id: "html-img-alt",
    area: "programacao",
    materia: "HTML",
    enunciado:
      "Qual atributo da tag <img> descreve a imagem para quem usa leitor de tela?",
    dicas: [
      "Pense em quem não consegue ver a imagem: o que o leitor de tela precisa ler no lugar dela?",
      "É um texto alternativo. O nome do atributo é a abreviação de “alternative” em inglês.",
      'O atributo é alt. Exemplo: <img src="gato.jpg" alt="Gato dormindo no sofá">.',
    ],
    resposta:
      'O atributo alt, que guarda um texto alternativo. Ex.: <img src="gato.jpg" alt="Gato dormindo">.',
    confere: { aceita: [/\balt\b/] },
    en: {
      enunciado:
        "Which attribute of the <img> tag describes the image for screen reader users?",
      dicas: [
        "Think of someone who can't see the image: what does the screen reader need to read instead?",
        "It's an alternative text. The attribute name is short for “alternative”.",
        'The attribute is alt. Example: <img src="cat.jpg" alt="Cat sleeping on the couch">.',
      ],
      resposta:
        'The alt attribute, which holds alternative text. E.g.: <img src="cat.jpg" alt="Cat sleeping">.',
    },
  },
  {
    id: "html-lista",
    area: "programacao",
    materia: "HTML",
    enunciado:
      "Qual tag cria uma lista numerada? E qual tag é usada para cada item dela?",
    dicas: [
      "Existem dois tipos de lista: com bolinhas e com números. A numerada é a lista “ordenada”.",
      "Em inglês, lista ordenada é “ordered list”: a tag usa as iniciais. Cada item é um “list item”.",
      "A lista numerada é <ol> e cada item é <li>. (A de bolinhas é <ul>.)",
    ],
    resposta:
      "<ol> cria a lista numerada (ordered list) e cada item é um <li> (list item).",
    confere: {
      aceita: [/\bol\b/, /\bli\b/],
    },
    en: {
      enunciado:
        "Which tag creates a numbered list? And which tag is used for each item?",
      dicas: [
        "There are two kinds of list: with bullets and with numbers. The numbered one is the “ordered” list.",
        "The tag uses the initials of “ordered list”. Each item is a “list item”.",
        "The numbered list is <ol> and each item is <li>. (The bulleted one is <ul>.)",
      ],
      resposta:
        "<ol> creates the numbered list (ordered list) and each item is an <li> (list item).",
    },
  },
  {
    id: "html-strong",
    area: "programacao",
    materia: "HTML",
    enunciado:
      "Qual tag marca um texto como importante (o navegador costuma mostrar em negrito), com significado e não só visual?",
    dicas: [
      "Existe uma tag que só deixa em negrito e outra que diz que o texto é importante. Queremos a segunda.",
      "O leitor de tela pode dar ênfase ao texto dessa tag. O nome dela, em inglês, quer dizer “forte”.",
      "É a tag <strong>. A tag <b> só muda a aparência, sem dizer que o texto é importante.",
    ],
    resposta:
      "A tag <strong>. Ela diz que o texto é importante; a <b> só deixa em negrito.",
    confere: { aceita: [/strong/] },
    en: {
      enunciado:
        "Which tag marks text as important (browsers usually show it in bold), with meaning and not just looks?",
      dicas: [
        "There's a tag that only makes text bold and another one that says the text is important. We want the second.",
        "Screen readers can emphasize this tag's text. Its name means the opposite of “weak”.",
        "It's the <strong> tag. The <b> tag only changes how it looks, without saying the text is important.",
      ],
      resposta:
        "The <strong> tag. It says the text is important; <b> only makes it bold.",
    },
  },
  {
    id: "html-senha",
    area: "programacao",
    materia: "HTML",
    enunciado:
      "Que valor de type deixa um <input> escondendo o que a pessoa digita, como num campo de senha?",
    dicas: [
      "O <input> muda de comportamento conforme o atributo type: text, email, number…",
      "O valor é exatamente o nome, em inglês, do que se digita nesse campo.",
      'É type="password": cada letra aparece como um pontinho.',
    ],
    resposta: 'type="password". Ex.: <input type="password">.',
    confere: { aceita: [/password/] },
    en: {
      enunciado:
        "Which type value makes an <input> hide what the person types, like in a password field?",
      dicas: [
        "<input> changes behavior depending on the type attribute: text, email, number…",
        "The value is exactly the name of what you type in that field.",
        'It\'s type="password": each letter shows up as a dot.',
      ],
      resposta: 'type="password". E.g.: <input type="password">.',
    },
  },
  // ---------- CSS ----------
  {
    id: "css-cor",
    area: "programacao",
    materia: "CSS",
    enunciado: "Qual propriedade CSS muda a cor do texto de um elemento?",
    dicas: [
      "Não é a cor do fundo: é a cor das letras.",
      "O nome da propriedade é simplesmente a palavra “cor” em inglês.",
      "É color. Ex.: p { color: red; }. (A do fundo é background-color.)",
    ],
    resposta: "A propriedade color. Ex.: p { color: red; }",
    confere: {
      aceita: [/(?<![-\w])color\b/],
    },
    en: {
      enunciado: "Which CSS property changes the text color of an element?",
      dicas: [
        "Not the background color: the color of the letters.",
        "The property name is simply the word for “color”… exactly that.",
        "It's color. E.g.: p { color: red; }. (The background one is background-color.)",
      ],
      resposta: "The color property. E.g.: p { color: red; }",
    },
  },
  {
    id: "css-classe",
    area: "programacao",
    materia: "CSS",
    enunciado:
      "Este seletor escolhe elementos pela tag, pela classe ou pelo id?",
    codigo: ".botao {\n  color: red;\n}",
    dicas: [
      "Repare no primeiro caractere do seletor.",
      "No CSS, # indica id e . (ponto) indica outra coisa.",
      'O ponto indica classe: pega todo elemento com class="botao".',
    ],
    resposta:
      'Pela classe: o ponto indica classe, então pega os elementos com class="botao".',
    confere: { aceita: [/class/] },
    en: {
      enunciado: "Does this selector pick elements by tag, by class or by id?",
      codigo: ".button {\n  color: red;\n}",
      dicas: [
        "Look at the first character of the selector.",
        "In CSS, # means id and . (dot) means something else.",
        'The dot means class: it picks every element with class="button".',
      ],
      resposta:
        'By class: the dot means class, so it picks elements with class="button".',
    },
  },
  {
    id: "css-especificidade",
    area: "programacao",
    materia: "CSS",
    enunciado:
      'Um elemento tem class="destaque" e id="topo". Com o CSS abaixo, de que cor o texto dele fica?',
    codigo: ".destaque { color: blue; }\n#topo { color: green; }",
    dicas: [
      "As duas regras valem para o mesmo elemento. Quando isso acontece, uma “ganha” da outra.",
      "Quem ganha é a regra mais específica. O que é mais específico: uma classe ou um id?",
      "O id é mais específico que a classe, então vale o color do #topo.",
    ],
    resposta:
      "Verde (green): o seletor de id (#topo) é mais específico que o de classe.",
    confere: { aceita: [/verde|green/] },
    en: {
      enunciado:
        'An element has class="highlight" and id="top". With the CSS below, what color is its text?',
      codigo: ".highlight { color: blue; }\n#top { color: green; }",
      dicas: [
        "Both rules apply to the same element. When that happens, one “wins” over the other.",
        "The more specific rule wins. What's more specific: a class or an id?",
        "An id is more specific than a class, so #top's color applies.",
      ],
      resposta:
        "Green: the id selector (#top) is more specific than the class selector.",
    },
  },
  {
    id: "css-rem",
    area: "programacao",
    materia: "CSS",
    enunciado: "No CSS, 1rem é igual a quê?",
    dicas: [
      "O “r” de rem vem de “root” (raiz, em inglês). Qual é o elemento raiz da página?",
      "É o tamanho de fonte de um elemento específico, o <html>.",
      "1rem = o tamanho da fonte do <html>, que normalmente é 16px.",
    ],
    resposta:
      "Ao tamanho da fonte do elemento raiz (<html>), que normalmente é 16px.",
    confere: { aceita: [/raiz|root|html|16/] },
    en: {
      enunciado: "In CSS, what is 1rem equal to?",
      dicas: [
        "The “r” in rem stands for “root”. What is the page's root element?",
        "It's the font size of one specific element, <html>.",
        "1rem = the font size of <html>, which is usually 16px.",
      ],
      resposta:
        "The font size of the root element (<html>), which is usually 16px.",
    },
  },
  // ---------- Python ----------
  {
    id: "py-potencia",
    area: "programacao",
    materia: "Python",
    enunciado: "O que este código Python imprime?",
    codigo: "print(2 ** 3)",
    dicas: [
      "O operador ** não é multiplicação comum.",
      "Em Python, ** é potência: a ** b é a elevado a b.",
      "2 ** 3 = 2 × 2 × 2.",
    ],
    resposta: "8, porque 2 ** 3 é 2 elevado a 3 (2 × 2 × 2).",
    confere: {
      aceita: [/(?<![\d.,])8(?![\d.,])/],
    },
    en: {
      enunciado: "What does this Python code print?",
      dicas: [
        "The ** operator isn't regular multiplication.",
        "In Python, ** is power: a ** b is a to the power of b.",
        "2 ** 3 = 2 × 2 × 2.",
      ],
      resposta: "8, because 2 ** 3 is 2 to the power of 3 (2 × 2 × 2).",
    },
  },
  {
    id: "py-lista",
    area: "programacao",
    materia: "Python",
    enunciado: "O que este código Python imprime?",
    codigo: "nums = [10, 20, 30]\nprint(nums[1])",
    dicas: [
      "nums[1] pega um item da lista pela posição.",
      "Em Python, a contagem das posições começa em 0, não em 1.",
      "Posição 0 é o 10, posição 1 é o 20.",
    ],
    resposta: "20. As posições começam em 0, então nums[1] é o segundo item.",
    confere: { aceita: [/(?<![\d.,])20(?![\d.,])/] },
    en: {
      enunciado: "What does this Python code print?",
      dicas: [
        "nums[1] gets an item from the list by position.",
        "In Python, positions start counting at 0, not 1.",
        "Position 0 is 10, position 1 is 20.",
      ],
      resposta: "20. Positions start at 0, so nums[1] is the second item.",
    },
  },
  {
    id: "py-divisao-inteira",
    area: "programacao",
    materia: "Python",
    enunciado: "O que este código Python imprime?",
    codigo: "print(7 // 2)",
    dicas: [
      "Repare que são duas barras, não uma.",
      "Em Python, / é a divisão comum e // é a divisão inteira: joga fora a parte decimal.",
      "7 / 2 seria 3.5; com // sobra só a parte inteira.",
    ],
    resposta:
      "3. O // faz divisão inteira, descartando a parte decimal de 3.5.",
    confere: { aceita: [/(?<![\d.,])3(?![\d.,])/], parcial: [/3[.,]5/] },
    en: {
      enunciado: "What does this Python code print?",
      dicas: [
        "Notice it's two slashes, not one.",
        "In Python, / is regular division and // is integer (floor) division: it drops the decimal part.",
        "7 / 2 would be 3.5; with // only the whole part is left.",
      ],
      resposta:
        "3. // does integer division, dropping the decimal part of 3.5.",
    },
  },
  {
    id: "py-len",
    area: "programacao",
    materia: "Python",
    enunciado: "O que este código Python imprime?",
    codigo: 'print(len("Ana"))',
    dicas: [
      "len vem de “length” (comprimento).",
      "Para um texto (string), len conta quantos caracteres ele tem.",
      '"Ana" tem as letras A, n, a.',
    ],
    resposta: '3: len conta os caracteres de "Ana".',
    confere: { aceita: [/(?<![\d.,])3(?![\d.,])/] },
    en: {
      enunciado: "What does this Python code print?",
      dicas: [
        "len comes from “length”.",
        "For text (a string), len counts how many characters it has.",
        '"Ana" has the letters A, n, a.',
      ],
      resposta: '3: len counts the characters in "Ana".',
    },
  },
  // ---------- JavaScript ----------
  {
    id: "js-igualdade",
    area: "programacao",
    materia: "JavaScript",
    enunciado: "O que este código JavaScript mostra no console?",
    codigo: 'console.log(1 == "1", 1 === "1");',
    dicas: [
      "São duas comparações diferentes: uma com dois sinais de igual e outra com três.",
      "O == converte os tipos antes de comparar. O === compara o valor e também o tipo.",
      'O número 1 e o texto "1" têm o mesmo valor, mas tipos diferentes.',
    ],
    resposta:
      'true false. O == converte o texto "1" em número; o === exige o mesmo tipo.',
    confere: {
      aceita: [/(true|verdadeiro).*(false|falso)/],
      parcial: [/true|false|verdadeiro|falso/],
    },
    en: {
      enunciado: "What does this JavaScript code show in the console?",
      dicas: [
        "There are two different comparisons: one with two equal signs and one with three.",
        "== converts types before comparing. === compares the value and also the type.",
        'The number 1 and the text "1" have the same value but different types.',
      ],
      resposta:
        'true false. == turns the text "1" into a number; === requires the same type.',
    },
  },
  {
    id: "js-push",
    area: "programacao",
    materia: "JavaScript",
    enunciado: "O que este código JavaScript mostra no console?",
    codigo: "const a = [1, 2, 3];\na.push(4);\nconsole.log(a.length);",
    dicas: [
      "push faz alguma coisa com o array antes do console.log.",
      "push coloca um item novo no fim do array.",
      "O array tinha 3 itens e ganhou mais 1.",
    ],
    resposta:
      "4: o push adicionou o 4 no fim, então o array ficou com 4 itens.",
    confere: { aceita: [/(?<![\d.,])4(?![\d.,])/] },
    en: {
      enunciado: "What does this JavaScript code show in the console?",
      dicas: [
        "push does something to the array before console.log.",
        "push adds a new item at the end of the array.",
        "The array had 3 items and got 1 more.",
      ],
      resposta:
        "4: push added 4 at the end, so the array ended up with 4 items.",
    },
  },
  {
    id: "js-const",
    area: "programacao",
    materia: "JavaScript",
    enunciado:
      "Qual a diferença entre declarar uma variável com const e com let?",
    dicas: [
      "As duas criam variáveis que só existem dentro do bloco { }. A diferença está em mudar o valor depois.",
      "Tente: const x = 1; x = 2; O que acontece?",
      "Variável com const não pode receber outro valor depois; com let, pode.",
    ],
    resposta:
      "Com const a variável não pode ser reatribuída (receber outro valor); com let, pode.",
    confere: {
      aceita: [
        /const/,
        /reatribu|mud|troc|alter|receb|reassign|chang|constant|fix|outro valor|another value/,
      ],
    },
    en: {
      enunciado:
        "What's the difference between declaring a variable with const and with let?",
      dicas: [
        "Both create variables that only exist inside the { } block. The difference is about changing the value later.",
        "Try: const x = 1; x = 2; What happens?",
        "A const variable can't get another value later; a let variable can.",
      ],
      resposta:
        "A const variable can't be reassigned (given another value); a let variable can.",
    },
  },
  {
    id: "js-typeof",
    area: "programacao",
    materia: "JavaScript",
    enunciado: "O que este código JavaScript mostra no console?",
    codigo: "console.log(typeof []);",
    dicas: [
      "typeof diz o tipo de um valor em forma de texto.",
      'Parece que deveria ser "array", mas em JavaScript arrays são um tipo especial de outra coisa.',
      'Arrays são objetos em JavaScript, então typeof [] é "object".',
    ],
    resposta: '"object": em JavaScript, arrays são objetos.',
    confere: { aceita: [/object|objeto/] },
    en: {
      enunciado: "What does this JavaScript code show in the console?",
      dicas: [
        "typeof gives a value's type as text.",
        'You\'d expect "array", but in JavaScript arrays are a special kind of something else.',
        'Arrays are objects in JavaScript, so typeof [] is "object".',
      ],
      resposta: '"object": in JavaScript, arrays are objects.',
    },
  },
  // ---------- TypeScript ----------
  {
    id: "ts-opcional",
    area: "programacao",
    materia: "TypeScript",
    enunciado: "O que o ? depois de nome quer dizer nesta função?",
    codigo: "function ola(nome?: string) {\n  // ...\n}",
    dicas: [
      'Pense em como essa função pode ser chamada: ola("Ana") e ola().',
      "Sem o ?, chamar ola() daria erro, porque faltaria o argumento.",
      "O ? deixa o parâmetro opcional: dá para chamar a função sem ele.",
    ],
    resposta:
      "Que o parâmetro nome é opcional: dá para chamar ola() sem passar nada.",
    confere: {
      aceita: [
        /opcional|optional|nao (e|eh) obrigat|not required|sem passar|without/,
      ],
    },
    en: {
      enunciado: "What does the ? after name mean in this function?",
      codigo: "function hello(name?: string) {\n  // ...\n}",
      dicas: [
        'Think about how this function can be called: hello("Ana") and hello().',
        "Without the ?, calling hello() would be an error, because the argument would be missing.",
        "The ? makes the parameter optional: you can call the function without it.",
      ],
      resposta:
        "That the name parameter is optional: you can call hello() without passing anything.",
    },
  },
  {
    id: "ts-uniao",
    area: "programacao",
    materia: "TypeScript",
    enunciado: "Que tipos de valor a variável id pode guardar?",
    codigo: "let id: number | string;",
    dicas: [
      "A barra | no tipo é como um “ou”.",
      "Leia em voz alta: “id é number ou string”.",
      'id pode guardar um número (como 42) ou um texto (como "A42").',
    ],
    resposta:
      'Um número ou um texto (string): number | string quer dizer "um ou outro".',
    confere: { aceita: [/number|numero/, /string|texto|text/] },
    en: {
      enunciado: "What kinds of values can the id variable hold?",
      dicas: [
        "The bar | in the type works like an “or”.",
        "Read it out loud: “id is number or string”.",
        'id can hold a number (like 42) or text (like "A42").',
      ],
      resposta:
        'A number or text (string): number | string means "one or the other".',
    },
  },
  {
    id: "ts-interface",
    area: "programacao",
    materia: "TypeScript",
    enunciado: "Para que serve uma interface em TypeScript?",
    codigo: "interface Aluno {\n  nome: string;\n  idade: number;\n}",
    dicas: [
      "Olhe o exemplo: ele lista nomes e tipos.",
      "Um objeto do tipo Aluno precisa ter exatamente o quê?",
      "A interface descreve o formato de um objeto: quais propriedades ele tem e o tipo de cada uma.",
    ],
    resposta:
      "Para descrever o formato de um objeto: quais propriedades ele tem e de que tipo é cada uma.",
    confere: {
      aceita: [
        /formato|forma|estrutura|shape|structure|propriedad|propert|contrato|contract|campos|fields/,
      ],
    },
    en: {
      enunciado: "What is an interface for in TypeScript?",
      codigo: "interface Student {\n  name: string;\n  age: number;\n}",
      dicas: [
        "Look at the example: it lists names and types.",
        "What exactly does an object of type Student need to have?",
        "An interface describes the shape of an object: which properties it has and the type of each.",
      ],
      resposta:
        "To describe the shape of an object: which properties it has and the type of each one.",
    },
  },
  {
    id: "ts-any",
    area: "programacao",
    materia: "TypeScript",
    enunciado: "Por que é bom evitar o tipo any em TypeScript?",
    dicas: [
      "Qual é a grande vantagem de usar TypeScript em vez de JavaScript puro?",
      "Uma variável any aceita qualquer coisa. O que o TypeScript deixa de fazer com ela?",
      "Com any, o TypeScript para de verificar os tipos, e os erros só aparecem quando o código roda.",
    ],
    resposta:
      "Porque any desliga a verificação de tipos: o TypeScript para de avisar erros naquela variável.",
    confere: {
      aceita: [
        /verific|checag|confer|check|segur|safe|protec|deslig|turns? off|disabl/,
      ],
      parcial: [/tipo|type|erro|error|qualquer|anything/],
    },
    en: {
      enunciado: "Why is it good to avoid the any type in TypeScript?",
      dicas: [
        "What's the big advantage of using TypeScript instead of plain JavaScript?",
        "An any variable accepts anything. What does TypeScript stop doing with it?",
        "With any, TypeScript stops checking types, and errors only show up when the code runs.",
      ],
      resposta:
        "Because any turns off type checking: TypeScript stops warning about errors in that variable.",
    },
  },
  // ---------- C ----------
  {
    id: "c-conta",
    area: "programacao",
    materia: "C",
    enunciado: "O que este código em C imprime?",
    codigo: 'int x = 5;\nprintf("%d", x * 2 + 1);',
    dicas: [
      "Primeiro troque x pelo valor dele.",
      "Lembre da ordem das operações: multiplicação vem antes da soma.",
      "5 * 2 = 10, e 10 + 1 = …",
    ],
    resposta: "11: primeiro 5 * 2 = 10, depois + 1.",
    confere: {
      aceita: [/(?<![\d.,])11(?![\d.,])/],
    },
    en: {
      enunciado: "What does this C code print?",
      dicas: [
        "First replace x with its value.",
        "Remember the order of operations: multiplication comes before addition.",
        "5 * 2 = 10, and 10 + 1 = …",
      ],
      resposta: "11: first 5 * 2 = 10, then + 1.",
    },
  },
  {
    id: "c-incremento",
    area: "programacao",
    materia: "C",
    enunciado: "O que este código em C imprime?",
    codigo: 'int i = 3;\nint j = i++;\nprintf("%d %d", i, j);',
    dicas: [
      "i++ faz duas coisas: entrega um valor para j e aumenta i. A ordem importa.",
      "Com i++ (depois da variável), o j recebe o valor antigo e só depois o i aumenta.",
      "j fica com 3 e i vira 4.",
    ],
    resposta:
      "4 3: j recebe o valor antigo de i (3) e depois i aumenta para 4.",
    confere: { aceita: [/4\D+3/] },
    en: {
      enunciado: "What does this C code print?",
      dicas: [
        "i++ does two things: gives a value to j and increases i. The order matters.",
        "With i++ (after the variable), j gets the old value and only then i increases.",
        "j ends up as 3 and i becomes 4.",
      ],
      resposta: "4 3: j gets i's old value (3) and then i increases to 4.",
    },
  },
  {
    id: "c-vetor",
    area: "programacao",
    materia: "C",
    enunciado: "O que este código em C imprime?",
    codigo: 'int v[3] = {7, 8, 9};\nprintf("%d", v[0]);',
    dicas: [
      "v[0] pega um elemento do vetor pela posição.",
      "Em C, a primeira posição de um vetor é a 0.",
      "v[0] é o primeiro valor da lista {7, 8, 9}.",
    ],
    resposta: "7: em C a primeira posição do vetor é a 0.",
    confere: {
      aceita: [/(?<![\d.,])7(?![\d.,])/],
    },
    en: {
      enunciado: "What does this C code print?",
      dicas: [
        "v[0] gets an element of the array by position.",
        "In C, the first position of an array is 0.",
        "v[0] is the first value of the list {7, 8, 9}.",
      ],
      resposta: "7: in C the first position of an array is 0.",
    },
  },
  {
    id: "c-ponteiro",
    area: "programacao",
    materia: "C",
    enunciado: "O que este código em C imprime?",
    codigo: 'int a = 10;\nint *p = &a;\n*p = 20;\nprintf("%d", a);',
    dicas: [
      "&a é o endereço de a. Então p aponta para onde?",
      "*p acessa o que está no endereço guardado em p.",
      "Mudar *p é mudar a própria variável a.",
    ],
    resposta: "20: p aponta para a, então *p = 20 muda o valor de a.",
    confere: {
      aceita: [/(?<![\d.,])20(?![\d.,])/],
    },
    en: {
      enunciado: "What does this C code print?",
      dicas: [
        "&a is the address of a. So where does p point?",
        "*p accesses what's at the address stored in p.",
        "Changing *p is changing the variable a itself.",
      ],
      resposta: "20: p points to a, so *p = 20 changes a's value.",
    },
  },
  // ---------- C++ ----------
  {
    id: "cpp-precedencia",
    area: "programacao",
    materia: "C++",
    enunciado: "O que este código C++ imprime?",
    codigo: "std::cout << 3 + 4 * 2;",
    dicas: [
      "Tem uma soma e uma multiplicação na mesma conta. Qual vem primeiro?",
      "Como na matemática, a multiplicação é feita antes da soma.",
      "4 * 2 = 8, e depois 3 + 8.",
    ],
    resposta: "11: primeiro 4 * 2 = 8, depois 3 + 8.",
    confere: {
      aceita: [/(?<![\d.,])11(?![\d.,])/],
    },
    en: {
      enunciado: "What does this C++ code print?",
      dicas: [
        "There's an addition and a multiplication in the same expression. Which comes first?",
        "Just like in math, multiplication happens before addition.",
        "4 * 2 = 8, then 3 + 8.",
      ],
      resposta: "11: first 4 * 2 = 8, then 3 + 8.",
    },
  },
  {
    id: "cpp-bool",
    area: "programacao",
    materia: "C++",
    enunciado: "O que este código C++ imprime?",
    codigo: "std::cout << (5 > 3);",
    dicas: [
      "5 > 3 é uma comparação. Ela é verdadeira ou falsa?",
      "O resultado é um bool. Mas o cout, por padrão, não escreve a palavra true.",
      "Por padrão, o cout mostra true como 1 e false como 0.",
    ],
    resposta: "1: a comparação é verdadeira, e o cout mostra true como 1.",
    confere: { aceita: [/(?<![\d.,])1(?![\d.,])/], parcial: [/true|verdade/] },
    en: {
      enunciado: "What does this C++ code print?",
      dicas: [
        "5 > 3 is a comparison. Is it true or false?",
        "The result is a bool. But cout, by default, doesn't write the word true.",
        "By default, cout shows true as 1 and false as 0.",
      ],
      resposta: "1: the comparison is true, and cout shows true as 1.",
    },
  },
  {
    id: "cpp-string",
    area: "programacao",
    materia: "C++",
    enunciado: "O que este código C++ imprime?",
    codigo: 'std::string s = "oi";\ns += "!";\nstd::cout << s.size();',
    dicas: [
      "O += junta um texto no fim de s.",
      'Depois da segunda linha, s vale "oi!".',
      "size() conta os caracteres: o, i, !.",
    ],
    resposta: '3: depois do +=, s vale "oi!", que tem 3 caracteres.',
    confere: {
      aceita: [/(?<![\d.,])3(?![\d.,])/],
    },
    en: {
      enunciado: "What does this C++ code print?",
      codigo: 'std::string s = "hi";\ns += "!";\nstd::cout << s.size();',
      dicas: [
        "+= appends text to the end of s.",
        'After the second line, s is "hi!".',
        "size() counts the characters: h, i, !.",
      ],
      resposta: '3: after +=, s is "hi!", which has 3 characters.',
    },
  },
  {
    id: "cpp-for",
    area: "programacao",
    materia: "C++",
    enunciado: "O que este código C++ imprime?",
    codigo: "for (int i = 0; i < 4; i += 2)\n  std::cout << i;",
    dicas: [
      "Anote os valores de i em cada volta. Ele começa em 0.",
      "A cada volta, i aumenta 2. O laço para quando i < 4 deixa de ser verdade.",
      "i vale 0, depois 2, depois 4 (e aí para).",
    ],
    resposta: '"02": i vale 0 e depois 2; quando chega a 4, o laço para.',
    confere: {
      aceita: [/\b0\s*,?\s*(e|and)?\s*2\b|\b02\b/],
    },
    en: {
      enunciado: "What does this C++ code print?",
      dicas: [
        "Write down i's value on each loop. It starts at 0.",
        "Each loop, i goes up by 2. The loop stops when i < 4 is no longer true.",
        "i is 0, then 2, then 4 (and it stops).",
      ],
      resposta: '"02": i is 0 and then 2; when it reaches 4, the loop stops.',
    },
  },
  // ---------- C# ----------
  {
    id: "cs-interpolacao",
    area: "programacao",
    materia: "C#",
    enunciado: "O que este código C# escreve na tela?",
    codigo: 'int idade = 16;\nConsole.WriteLine($"Tenho {idade + 1} anos");',
    dicas: [
      "O $ antes das aspas deixa colocar contas dentro das chaves { }.",
      "O que está entre { } é calculado e o resultado entra no texto.",
      "idade + 1 = 17.",
    ],
    resposta: '"Tenho 17 anos": o $ calcula idade + 1 dentro do texto.',
    confere: {
      aceita: [/(?<![\d.,])17(?![\d.,])/],
      parcial: [/idade \+ 1|age \+ 1/],
    },
    en: {
      enunciado: "What does this C# code write on the screen?",
      codigo: 'int age = 16;\nConsole.WriteLine($"I am {age + 1}");',
      dicas: [
        "The $ before the quotes lets you put calculations inside the braces { }.",
        "Whatever is inside { } is calculated and the result goes into the text.",
        "age + 1 = 17.",
      ],
      resposta: '"I am 17": $ calculates age + 1 inside the text.',
    },
  },
  {
    id: "cs-ternario",
    area: "programacao",
    materia: "C#",
    enunciado: "O que este código C# escreve na tela?",
    codigo:
      'int n = 7;\nstring r = n % 2 == 0 ? "par" : "ímpar";\nConsole.WriteLine(r);',
    dicas: [
      "n % 2 é o resto da divisão de n por 2.",
      "O operador ? : escolhe o primeiro valor se a condição for verdadeira, senão o segundo.",
      "7 % 2 é 1, então n % 2 == 0 é falso.",
    ],
    resposta:
      '"ímpar": 7 % 2 é 1, então a condição é falsa e vale o segundo valor.',
    confere: { aceita: [/impar|odd/] },
    en: {
      enunciado: "What does this C# code write on the screen?",
      codigo:
        'int n = 7;\nstring r = n % 2 == 0 ? "even" : "odd";\nConsole.WriteLine(r);',
      dicas: [
        "n % 2 is the remainder of n divided by 2.",
        "The ? : operator picks the first value if the condition is true, otherwise the second.",
        "7 % 2 is 1, so n % 2 == 0 is false.",
      ],
      resposta:
        '"odd": 7 % 2 is 1, so the condition is false and the second value is used.',
    },
  },
  {
    id: "cs-lista",
    area: "programacao",
    materia: "C#",
    enunciado: "O que este código C# escreve na tela?",
    codigo:
      "var l = new List<int> { 1, 2, 3 };\nl.Remove(2);\nConsole.WriteLine(l.Count);",
    dicas: [
      "Remove(2) tira um item da lista. Tira o item de valor 2 ou o da posição 2?",
      "Remove tira pelo valor; quem tira pela posição é o RemoveAt.",
      "A lista vira { 1, 3 }. Count conta os itens.",
    ],
    resposta: "2: Remove(2) tira o valor 2, e sobram { 1, 3 }.",
    confere: { aceita: [/(?<![\d.,])2(?![\d.,])/] },
    en: {
      enunciado: "What does this C# code write on the screen?",
      dicas: [
        "Remove(2) takes an item out of the list. The item with value 2 or the one at position 2?",
        "Remove removes by value; RemoveAt is the one that removes by position.",
        "The list becomes { 1, 3 }. Count counts the items.",
      ],
      resposta: "2: Remove(2) removes the value 2, leaving { 1, 3 }.",
    },
  },
  {
    id: "cs-nulo",
    area: "programacao",
    materia: "C#",
    enunciado: "O que este código C# escreve na tela?",
    codigo: 'string? nome = null;\nConsole.WriteLine(nome ?? "anônimo");',
    dicas: [
      "O operador ?? olha o valor da esquerda primeiro.",
      "Se o valor da esquerda for null, o ?? usa o da direita.",
      "nome é null.",
    ],
    resposta: '"anônimo": nome é null, então o ?? usa o valor da direita.',
    confere: { aceita: [/anonim|anonym/] },
    en: {
      enunciado: "What does this C# code write on the screen?",
      codigo: 'string? name = null;\nConsole.WriteLine(name ?? "anonymous");',
      dicas: [
        "The ?? operator looks at the left value first.",
        "If the left value is null, ?? uses the one on the right.",
        "name is null.",
      ],
      resposta: '"anonymous": name is null, so ?? uses the value on the right.',
    },
  },
  // ---------- COBOL ----------
  {
    id: "cobol-display",
    area: "programacao",
    materia: "COBOL",
    enunciado: "O que este comando COBOL faz?",
    codigo: 'DISPLAY "OLA, MUNDO".',
    dicas: [
      "COBOL foi feito para parecer inglês. Traduza a palavra do comando.",
      "“Display” quer dizer “mostrar, exibir”.",
      "O DISPLAY escreve na tela o que vem depois dele.",
    ],
    resposta: 'Mostra o texto "OLA, MUNDO" na tela.',
    confere: {
      aceita: [/mostr|exib|imprim|escrev|tela|print|show|screen|output|writes/],
    },
    en: {
      enunciado: "What does this COBOL command do?",
      codigo: 'DISPLAY "HELLO, WORLD".',
      dicas: [
        "COBOL was designed to read like English. Read the command word.",
        "“Display” means “show”.",
        "DISPLAY writes on the screen whatever comes after it.",
      ],
      resposta: 'It shows the text "HELLO, WORLD" on the screen.',
    },
  },
  {
    id: "cobol-pic9",
    area: "programacao",
    materia: "COBOL",
    enunciado:
      "Que tipo de dado e quantos dígitos a variável IDADE pode guardar?",
    codigo: "01 IDADE PIC 9(3).",
    dicas: [
      "PIC (de “picture”) descreve o formato da variável.",
      "No PIC, o 9 representa um dígito numérico. O (3) diz quantas vezes ele se repete.",
      "9(3) é o mesmo que 999: um número com até 3 dígitos.",
    ],
    resposta:
      "Um número com até 3 dígitos (de 0 a 999): o 9 é dígito e o (3) é a quantidade.",
    confere: {
      aceita: [/numer|digit|algaris/, /(?<![\d.,])3(?![\d.,])|tres|three|999/],
      parcial: [/numer|digit/],
    },
    en: {
      enunciado:
        "What kind of data, and how many digits, can the AGE variable hold?",
      codigo: "01 AGE PIC 9(3).",
      dicas: [
        "PIC (from “picture”) describes the variable's format.",
        "In a PIC, 9 stands for a numeric digit. The (3) says how many times it repeats.",
        "9(3) is the same as 999: a number with up to 3 digits.",
      ],
      resposta:
        "A number with up to 3 digits (0 to 999): 9 is a digit and (3) is how many.",
    },
  },
  {
    id: "cobol-add",
    area: "programacao",
    materia: "COBOL",
    enunciado: "O que este trecho COBOL mostra na tela?",
    codigo: "01 X PIC 99.\n...\nMOVE 10 TO X.\nADD 5 TO X.\nDISPLAY X.",
    dicas: [
      "MOVE coloca um valor dentro da variável.",
      "ADD 5 TO X soma 5 ao que já está em X.",
      "X começa com 10 e ganha mais 5.",
    ],
    resposta: "15: X recebe 10 e depois soma 5.",
    confere: { aceita: [/(?<![\d.,])15(?![\d.,])/] },
    en: {
      enunciado: "What does this COBOL snippet show on the screen?",
      dicas: [
        "MOVE puts a value into the variable.",
        "ADD 5 TO X adds 5 to what's already in X.",
        "X starts at 10 and gets 5 more.",
      ],
      resposta: "15: X gets 10 and then 5 is added.",
    },
  },
  {
    id: "cobol-divisoes",
    area: "programacao",
    materia: "COBOL",
    enunciado: "Todo programa COBOL é dividido em quatro DIVISIONs. Quais são?",
    dicas: [
      "A primeira identifica o programa (nome, autor). A última tem as instruções.",
      "No meio ficam a do ambiente (arquivos, computador) e a dos dados (variáveis).",
      "IDENTIFICATION, ENVIRONMENT, DATA e PROCEDURE.",
    ],
    resposta: "IDENTIFICATION, ENVIRONMENT, DATA e PROCEDURE DIVISION.",
    confere: {
      aceita: [
        /identif/,
        /environ|ambiente/,
        /data|dados/,
        /procedure|procedimento/,
      ],
      parcial: [/identif|environ|procedure/],
    },
    en: {
      enunciado:
        "Every COBOL program is split into four DIVISIONs. Which are they?",
      dicas: [
        "The first identifies the program (name, author). The last holds the instructions.",
        "In between are the environment one (files, computer) and the data one (variables).",
        "IDENTIFICATION, ENVIRONMENT, DATA and PROCEDURE.",
      ],
      resposta: "IDENTIFICATION, ENVIRONMENT, DATA and PROCEDURE DIVISION.",
    },
  },
  {
    id: "cobol-picx",
    area: "programacao",
    materia: "COBOL",
    enunciado: "O que PIC X(10) quer dizer nesta variável?",
    codigo: "01 NOME PIC X(10).",
    dicas: [
      "Na outra pergunta, o 9 do PIC era dígito. O X representa outro tipo de caractere.",
      "X aceita qualquer caractere: letras, números e símbolos.",
      "X(10) guarda um texto de até 10 caracteres.",
    ],
    resposta: "Que NOME guarda texto (qualquer caractere) com até 10 posições.",
    confere: {
      aceita: [
        /texto|alfanum|caracter|letra|text|alphanum|character|string/,
        /(?<![\d.,])10(?![\d.,])|dez|ten/,
      ],
      parcial: [/texto|alfanum|caracter|text|character|string/],
    },
    en: {
      enunciado: "What does PIC X(10) mean for this variable?",
      codigo: "01 NAME PIC X(10).",
      dicas: [
        "In a PIC, 9 meant a digit. X stands for another kind of character.",
        "X accepts any character: letters, numbers and symbols.",
        "X(10) holds text of up to 10 characters.",
      ],
      resposta: "That NAME holds text (any character) with up to 10 positions.",
    },
  },
  // ---------- Pascal ----------
  {
    id: "pascal-div",
    area: "programacao",
    materia: "Pascal",
    enunciado: "O que este código Pascal imprime?",
    codigo: "writeln(10 div 3);",
    dicas: [
      "Em Pascal, div é um operador de divisão especial.",
      "div faz a divisão inteira: descarta a parte depois da vírgula.",
      "10 / 3 = 3,33…, e div fica só com a parte inteira.",
    ],
    resposta: "3: div faz a divisão inteira de 10 por 3.",
    confere: { aceita: [/(?<![\d.,])3(?![\d.,])/], parcial: [/3[.,]3/] },
    en: {
      enunciado: "What does this Pascal code print?",
      dicas: [
        "In Pascal, div is a special division operator.",
        "div does integer division: it drops the decimal part.",
        "10 / 3 = 3.33…, and div keeps only the whole part.",
      ],
      resposta: "3: div does integer division of 10 by 3.",
    },
  },
  {
    id: "pascal-mod",
    area: "programacao",
    materia: "Pascal",
    enunciado: "O que este código Pascal imprime?",
    codigo: "writeln(10 mod 3);",
    dicas: [
      "mod não devolve o resultado da divisão.",
      "mod devolve o resto da divisão.",
      "10 = 3 × 3 + 1.",
    ],
    resposta: "1: mod é o resto da divisão de 10 por 3 (10 = 3 × 3 + 1).",
    confere: {
      aceita: [/(?<![\d.,])1(?![\d.,])/],
    },
    en: {
      enunciado: "What does this Pascal code print?",
      dicas: [
        "mod doesn't return the result of the division.",
        "mod returns the remainder of the division.",
        "10 = 3 × 3 + 1.",
      ],
      resposta: "1: mod is the remainder of 10 divided by 3 (10 = 3 × 3 + 1).",
    },
  },
  {
    id: "pascal-atribuicao",
    area: "programacao",
    materia: "Pascal",
    enunciado:
      "Em Pascal, qual é o operador para guardar um valor numa variável: = ou :=?",
    dicas: [
      "Em Pascal, um dos dois é usado para comparar, como num if.",
      "A atribuição tem dois caracteres.",
      "x := 5 guarda o 5 em x; x = 5 pergunta se x é igual a 5.",
    ],
    resposta: ":= é a atribuição (x := 5). O = é usado para comparar.",
    confere: { aceita: [/:=/] },
    en: {
      enunciado:
        "In Pascal, which operator stores a value in a variable: = or :=?",
      dicas: [
        "In Pascal, one of the two is used for comparing, like in an if.",
        "Assignment has two characters.",
        "x := 5 stores 5 in x; x = 5 asks whether x equals 5.",
      ],
      resposta: ":= is assignment (x := 5). = is used for comparing.",
    },
  },
  {
    id: "pascal-for",
    area: "programacao",
    materia: "Pascal",
    enunciado: "O que este código Pascal imprime?",
    codigo: "for i := 1 to 3 do\n  write(i * 2, ' ');",
    dicas: [
      "O for repete com i valendo 1, depois 2, depois 3.",
      "Em cada volta, ele escreve o dobro de i e um espaço.",
      "1 × 2, 2 × 2, 3 × 2.",
    ],
    resposta: "2 4 6: o laço escreve o dobro de i para i = 1, 2 e 3.",
    confere: { aceita: [/2\D+4\D+6/] },
    en: {
      enunciado: "What does this Pascal code print?",
      dicas: [
        "The for loop repeats with i being 1, then 2, then 3.",
        "Each time, it writes double i and a space.",
        "1 × 2, 2 × 2, 3 × 2.",
      ],
      resposta: "2 4 6: the loop writes double i for i = 1, 2 and 3.",
    },
  },
  {
    id: "pascal-begin",
    area: "programacao",
    materia: "Pascal",
    enunciado: "Para que servem o begin e o end em Pascal?",
    codigo:
      "if nota >= 6 then\nbegin\n  writeln('Passou');\n  aprovados := aprovados + 1;\nend;",
    dicas: [
      "Repare que dentro do if há duas instruções, não uma.",
      "Sem o begin/end, o if só valeria para a primeira instrução.",
      "begin e end juntam várias instruções num bloco, como as chaves { } em C.",
    ],
    resposta:
      "Juntam várias instruções num bloco só (como as chaves { } em C).",
    confere: {
      aceita: [
        /bloco|block|agrup|junta|group|chave|brace|delimit|inicio e (o )?fim|start and end/,
      ],
    },
    en: {
      enunciado: "What are begin and end for in Pascal?",
      codigo:
        "if grade >= 6 then\nbegin\n  writeln('Passed');\n  passed := passed + 1;\nend;",
      dicas: [
        "Notice there are two instructions inside the if, not one.",
        "Without begin/end, the if would only apply to the first instruction.",
        "begin and end group several instructions into a block, like braces { } in C.",
      ],
      resposta:
        "They group several instructions into a single block (like braces { } in C).",
    },
  },
  // ---------- Assembly (x86) ----------
  {
    id: "asm-add",
    area: "programacao",
    materia: "Assembly",
    enunciado: "Depois destas instruções (Assembly x86), quanto vale eax?",
    codigo: "mov eax, 5\nadd eax, 3",
    dicas: [
      "mov copia um valor para dentro do registrador.",
      "add soma o segundo valor ao que já está no registrador.",
      "eax recebe 5 e depois ganha mais 3.",
    ],
    resposta: "8: mov coloca 5 em eax e add soma 3.",
    confere: { aceita: [/(?<![\d.,])8(?![\d.,])/] },
    en: {
      enunciado: "After these instructions (x86 Assembly), what is eax?",
      dicas: [
        "mov copies a value into the register.",
        "add adds the second value to what's already in the register.",
        "eax gets 5 and then 3 more.",
      ],
      resposta: "8: mov puts 5 in eax and add adds 3.",
    },
  },
  {
    id: "asm-sub-inc",
    area: "programacao",
    materia: "Assembly",
    enunciado: "Depois destas instruções (Assembly x86), quanto vale ebx?",
    codigo: "mov ebx, 10\nsub ebx, 4\ninc ebx",
    dicas: [
      "Siga linha por linha, anotando o valor de ebx.",
      "sub subtrai. inc vem de “increment”: aumenta em 1.",
      "10 − 4 = 6, e depois mais 1.",
    ],
    resposta: "7: 10 − 4 = 6, e o inc soma 1.",
    confere: {
      aceita: [/(?<![\d.,])7(?![\d.,])/],
      parcial: [/(?<![\d.,])6(?![\d.,])/],
    },
    en: {
      enunciado: "After these instructions (x86 Assembly), what is ebx?",
      dicas: [
        "Go line by line, writing down ebx's value.",
        "sub subtracts. inc stands for “increment”: adds 1.",
        "10 − 4 = 6, then 1 more.",
      ],
      resposta: "7: 10 − 4 = 6, and inc adds 1.",
    },
  },
  {
    id: "asm-registrador",
    area: "programacao",
    materia: "Assembly",
    enunciado: "Em Assembly, o que é um registrador (como eax ou ebx)?",
    dicas: [
      "Os registradores não ficam na memória RAM: ficam em outro lugar do computador.",
      "Eles ficam dentro do próprio processador e guardam valores.",
      "São espaços de memória pequenos e muito rápidos, dentro da CPU, usados nas contas.",
    ],
    resposta:
      "Um espaço de memória pequeno e muito rápido dentro do processador (CPU).",
    confere: {
      aceita: [
        /processador|cpu|processor/,
        /memori|guard|armazen|memory|stor|hold|valor|value/,
      ],
      parcial: [/memori|memory|guard|armazen|stor/],
    },
    en: {
      enunciado: "In Assembly, what is a register (like eax or ebx)?",
      dicas: [
        "Registers aren't in RAM: they're somewhere else in the computer.",
        "They're inside the processor itself and they hold values.",
        "They're small, very fast storage spaces inside the CPU, used in calculations.",
      ],
      resposta: "A small, very fast storage space inside the processor (CPU).",
    },
  },
  {
    id: "asm-jmp",
    area: "programacao",
    materia: "Assembly",
    enunciado: "O que a instrução jmp faz?",
    codigo: "jmp fim\nmov eax, 1\nfim:\nmov ebx, 2",
    dicas: [
      "jmp vem de “jump” em inglês.",
      "Normalmente o processador roda uma linha depois da outra. O jmp muda isso.",
      "jmp fim pula direto para o rótulo fim:, sem rodar o que está no meio.",
    ],
    resposta:
      "Pula para outro ponto do código (o rótulo indicado), sem condição. Aqui o mov eax, 1 nem roda.",
    confere: {
      aceita: [
        /pula|salt|desvi|vai (direto )?para|jump|go(es)? to|goto|branch|skip/,
      ],
    },
    en: {
      enunciado: "What does the jmp instruction do?",
      codigo: "jmp done\nmov eax, 1\ndone:\nmov ebx, 2",
      dicas: [
        "jmp is short for “jump”.",
        "Normally the processor runs one line after another. jmp changes that.",
        "jmp done goes straight to the done: label, skipping what's in between.",
      ],
      resposta:
        "It jumps to another point in the code (the given label), unconditionally. Here mov eax, 1 never runs.",
    },
  },
  {
    id: "asm-shl",
    area: "programacao",
    materia: "Assembly",
    enunciado: "Depois destas instruções (Assembly x86), quanto vale eax?",
    codigo: "mov eax, 3\nshl eax, 1",
    dicas: [
      "shl vem de “shift left”: empurra os bits para a esquerda.",
      "Em binário, 3 é 11. Empurrando uma casa para a esquerda, vira 110.",
      "Deslocar 1 bit para a esquerda é o mesmo que multiplicar por 2.",
    ],
    resposta:
      "6: shl eax, 1 desloca os bits uma casa para a esquerda, o que multiplica por 2.",
    confere: {
      aceita: [/(?<![\d.,])6(?![\d.,])/],
    },
    en: {
      enunciado: "After these instructions (x86 Assembly), what is eax?",
      dicas: [
        "shl stands for “shift left”: it pushes the bits to the left.",
        "In binary, 3 is 11. Shifting one place left gives 110.",
        "Shifting 1 bit left is the same as multiplying by 2.",
      ],
      resposta:
        "6: shl eax, 1 shifts the bits one place left, which multiplies by 2.",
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
