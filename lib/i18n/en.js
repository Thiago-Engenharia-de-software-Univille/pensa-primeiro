// Português → English. A chave é o texto exato em português usado no código.
// Textos com {nome} recebem valores na hora: t("Abrir {nome}", { nome }).
// Gerado a partir das frases do site; para mudar uma tradução, é só editar aqui.
const EN = {
  Pensa: "Think",
  "primeiro.": "first.",
  "Uma IA de estudos que pede a sua tentativa antes de ajudar e libera as dicas aos poucos. A resposta vem depois.":
    "A study AI that asks for your attempt before helping and gives out hints a little at a time. The answer comes later.",
  "Começar a estudar": "Start studying",
  "Conhecer o trabalho": "Learn about the project",
  "Sete em cada dez alunos do ensino médio já usam IA nas pesquisas da escola. Só três em cada dez aprenderam a usar.":
    "Seven out of ten high school students already use AI for school research. Only three out of ten were taught how to use it.",
  "Quando a IA entrega a resposta pronta, quem estuda pula a parte em que o aprendizado acontece. Os pesquisadores chamam isso de descarregamento cognitivo: a ferramenta de apoio vira substituta do pensamento.":
    "When AI hands over the finished answer, the learner skips the part where learning actually happens. Researchers call this cognitive offloading: the support tool becomes a substitute for thinking.",
  "O Pensa Primeiro não proíbe a IA. Ele só muda a ordem.":
    "Pensa Primeiro doesn't ban AI. It just changes the order.",
  "Fonte: TIC Educação 2024, Cetic.br (2025).":
    "Source: TIC Educação 2024, Cetic.br (2025).",
  "Como funciona": "How it works",
  "O que dá para fazer aqui?": "What can you do here?",
  "É um protótipo: as dicas foram escritas pelo grupo para simular como a IA responderia.":
    "It's a prototype: the hints were written by the team to simulate how the AI would answer.",
  "Um exemplo do Confira a IA. A frase riscada é a errada:":
    "An example from Check the AI. The crossed-out sentence is the wrong one:",
  "Exemplo de resposta com erro": "Example of an answer with a mistake",
  "No primeiro mês, 10% de R$ 1.000 dão R$ 100.":
    "In the first month, 10% of R$ 1,000 is R$ 100.",
  "No segundo mês, os juros são de novo R$ 100.":
    "In the second month, the interest is R$ 100 again.",
  "Então o total fica R$ 1.200.": "So the total is R$ 1,200.",
  "De onde veio este site?": "Where did this site come from?",
  "O Pensa Primeiro é o protótipo do trabalho":
    "Pensa Primeiro is the prototype of the project",
  ", da disciplina de Interação Humano-Computador do curso de Engenharia de Software da Univille. A pergunta que guiou tudo foi: o uso exagerado da IA está diminuindo a nossa capacidade de raciocinar, criar e lembrar?":
    ", for the Human-Computer Interaction course in Software Engineering at Univille. The question that guided everything was: is overusing AI reducing our ability to reason, create and remember?",
  "Ver a pesquisa completa": "See the full research",
  "Ver a apresentação ↗": "See the presentation ↗",
  "Antes de perguntar para a IA, tente uma vez.":
    "Before asking the AI, try once.",
  "A IA que te ajuda a pensar, não a copiar.":
    "The AI that helps you think, not copy.",
  "Pular para o conteúdo": "Skip to content",
  Páginas: "Pages",
  "O trabalho": "The project",
  "Apresentação ↗": "Presentation ↗",
  "Trabalho em PDF ↗": "Project as PDF ↗",
  "Código no GitHub ↗": "Code on GitHub ↗",
  "Tour com o Parafuso": "Tour with Parafuso",
  "Perguntar ao Parafuso": "Ask Parafuso",
  "Código aberto: Apache 2.0 ou MIT.": "Open source: Apache 2.0 or MIT.",
  "Pensa Primeiro, início": "Pensa Primeiro, home",
  "Trabalho de Interação Humano-Computador, Engenharia de Software, Univille, 2026.":
    "Human-Computer Interaction project, Software Engineering, Univille, 2026.",
  "O que você quer estudar?": "What do you want to study?",
  "As dicas foram escritas pelo grupo para simular a IA. A conferência das respostas usa a IA de verdade.":
    "The hints were written by the team to simulate the AI. Checking your answers uses a real AI.",
  "Feita · refazer": "Done · redo",
  "Continuar de onde parou": "Continue where you left off",
  Programação: "Programming",
  "Matérias da escola": "School subjects",
  "Outra dúvida": "Another question",
  "Sua pergunta": "Your question",
  "Tenho uma dúvida que não está aqui": "I have a question that isn't here",
  "Qual é a sua pergunta?": "What's your question?",
  "As dicas para perguntas livres são de método: ensinam o caminho, não o conteúdo. A IA confere a sua resposta.":
    "Hints for your own questions are about method: they teach the way, not the content. The AI checks your answer.",
  "Ex.: Como calcular a área de um triângulo?":
    "E.g.: How do I find the area of a triangle?",
  Continuar: "Continue",
  Cancelar: "Cancel",
  "Volta para a lista. O que você escreveu fica guardado.":
    "Back to the list. What you wrote is saved.",
  "Trocar de pergunta": "Change question",
  "Com o código mostrado na tela.": "With the code shown on the screen.",
  "Estudar outra pergunta": "Study another question",
  "Começa esta pergunta do zero. O resultado de agora continua no painel.":
    "Starts this question from scratch. Your current result stays on the dashboard.",
  "Refazer esta": "Redo this one",
  "Ver meu painel": "See my dashboard",
  "Qual a sua tentativa?": "What's your attempt?",
  "Escreva o que você acha, mesmo sem certeza. Errar aqui faz parte.":
    "Write what you think, even if you're not sure. Getting it wrong here is part of it.",
  "Eu acho que…": "I think that…",
  "Confere a sua tentativa. Primeiro o verificador do site; se precisar, a IA.":
    "Checks your attempt. First the site's checker; if needed, the AI.",
  "Escreva a sua tentativa primeiro.": "Write your attempt first.",
  "Conferindo…": "Checking…",
  "Conferir minha resposta": "Check my answer",
  "Mostra o painel de dicas ao lado. Elas continuam fechadas até você pedir.":
    "Shows the hints panel on the side. They stay closed until you ask.",
  "Voltar às dicas": "Back to the hints",
  "Pedir a primeira dica": "Ask for the first hint",
  "Não sei por onde começar.": "I don't know where to start.",
  "Vai para as dicas mesmo sem tentativa. Tudo bem começar por aqui.":
    "Goes to the hints even without an attempt. It's fine to start here.",
  "Não sei por onde começar": "I don't know where to start",
  "Use se a conferência se enganou. A pergunta fica marcada como resolvida.":
    "Use it if the check got it wrong. The question is marked as solved.",
  "Acho que acertei": "I think I got it",
  "Escreva um pouco mais para liberar a conferência e a dica.":
    "Write a bit more to unlock the check and the hint.",
  "Dica: Ctrl+Enter também confere.": "Tip: Ctrl+Enter also checks.",
  "O que você escreveu": "What you wrote",
  "Sua tentativa": "Your attempt",
  "Dá para ir corrigindo enquanto lê as dicas.":
    "You can keep fixing it while you read the hints.",
  "Confere a sua tentativa de novo.": "Checks your attempt again.",
  "Termina a pergunta sem resolver. Leve a dúvida para a aula.":
    "Ends the question without solving it. Take the doubt to class.",
  "Ainda não consegui": "Not there yet",
  "Termina a pergunta. Fica registrado que você precisou da resposta.":
    "Ends the question. It's recorded that you needed the answer.",
  "Entendi, terminar": "Got it, finish",
  "Ainda não foi dessa vez, e tudo bem.": "Not this time, and that's okay.",
  "Aqui ficam as dicas.": "The hints live here.",
  "Por isso as dicas apareceram aqui do lado.":
    "That's why the hints showed up here on the side.",
  "Elas começam fechadas e só abrem quando você pedir, uma de cada vez. A resposta fica lacrada até o fim. Dá para ocultar as dicas de novo quando quiser, e o seu painel mostra quantas você usou.":
    "They start closed and only open when you ask, one at a time. The answer stays sealed until the end. You can hide the hints again whenever you want, and your dashboard shows how many you used.",
  Entendi: "Got it",
  "{nome} oculta · mostrar": "{nome} hidden · show",
  "{nome} ainda fechada": "{nome} still closed",
  "Pergunta livre não tem resposta pronta neste protótipo. Confira o que você chegou com o material da aula ou com o professor.":
    "Your own questions don't have a ready answer in this prototype. Check what you came up with against your class material or with your teacher.",
  Resposta: "Answer",
  "A resposta fica aqui até o final.": "The answer stays here until the end.",
  "Abre a resposta. Fica registrado que você precisou dela.":
    "Opens the answer. It's recorded that you needed it.",
  "Abre depois da primeira dica.": "Opens after the first hint.",
  "Abre depois que você abrir as dicas.": "Opens after you open the hints.",
  "Abrir resposta": "Open answer",
  Lacrada: "Sealed",
  "Corrija a tentativa e confira de novo. Se quiser uma ajuda, abra uma dica.":
    "Fix your attempt and check again. If you want some help, open a hint.",
  "Corrija a tentativa e confira de novo.": "Fix your attempt and check again.",
  "Quer uma dica? Ela abre só quando você pedir.":
    "Want a hint? It only opens when you ask.",
  "Leu a dica? Corrija a tentativa e confira.":
    "Read the hint? Fix your attempt and check.",
  "Mostra a próxima dica. O painel conta quantas você usou.":
    "Shows the next hint. The dashboard counts how many you used.",
  "Abrir {nome}": "Open {nome}",
  "Mostra de novo as dicas que você já abriu.":
    "Shows the hints you already opened again.",
  "Esconde as dicas abertas para você tentar sem olhar.":
    "Hides the open hints so you can try without looking.",
  "Mostrar dicas": "Show hints",
  "Ocultar dicas": "Hide hints",
  "Conferido pela IA (Gemini)": "Checked by the AI (Gemini)",
  "Conferido pelo verificador do site.": "Checked by the site's checker.",
  "Use as dicas e, se achar que acertou, marque “Acho que acertei”.":
    "Use the hints and, if you think you got it, mark “I think I got it”.",
  "Uma dica de escrita, se quiser: ": "A writing tip, if you want: ",
  "Umas dicas de escrita, se quiser: ": "Some writing tips, if you want: ",
  "Corrigir para mim": "Fix it for me",
  "Deixar assim": "Leave it",
  "Confira a IA": "Check the AI",
  "IAs erram com a mesma confiança com que acertam. Cada resposta abaixo tem uma frase errada. Ache qual é.":
    "AIs get things wrong with the same confidence they get them right. Each answer below has one wrong sentence. Find it.",
  Rodadas: "Rounds",
  "Você achou o erro. Clique para rever.":
    "You found the mistake. Click to review.",
  "O erro passou. Clique para rever.":
    "The mistake slipped by. Click to review.",
  "Ir para a rodada {n}": "Go to round {n}",
  ": achou o erro": ": found the mistake",
  ": o erro passou": ": the mistake slipped by",
  "Responda pelo menos uma rodada primeiro.":
    "Answer at least one round first.",
  "Ver o placar final.": "See the final score.",
  Resultado: "Result",
  "Pergunta de um aluno": "A student's question",
  "Resposta da IA": "The AI's answer",
  "Frase {n}": "Sentence {n}",
  "Veja onde estava o erro:": "Here's where the mistake was:",
  "Toque na frase que está errada.": "Tap the sentence that's wrong.",
  "Ou use as teclas 1 a 4.": "Or use keys 1 to 4.",
  "(esta era a frase errada)": "(this was the wrong sentence)",
  "(a sua escolha)": "(your choice)",
  "Achou o erro.": "You found the mistake.",
  "Não era essa frase.": "That wasn't the one.",
  "Rodada anterior (tecla ←)": "Previous round (← key)",
  "← Anterior": "← Previous",
  "Próxima rodada (tecla →)": "Next round (→ key)",
  "Passa para a próxima sem responder (tecla →)":
    "Skip to the next one without answering (→ key)",
  "Ver resultado": "See result",
  "Próxima resposta →": "Next answer →",
  "Pular →": "Skip →",
  "Atalhos: 1 a 4 escolhem a frase, ← e → trocam de rodada.":
    "Shortcuts: 1 to 4 pick the sentence, ← and → change round.",
  "de {total}": "of {total}",
  "Nenhum erro passou por você.": "No mistake got past you.",
  "erro encontrado": "mistake found",
  "erros encontrados": "mistakes found",
  "Falta 1 rodada: toque nela no placar acima para responder.":
    "1 round left: tap it on the scoreboard above to answer.",
  "Faltam {n} rodadas: toque nelas no placar acima para responder.":
    "{n} rounds left: tap them on the scoreboard above to answer.",
  Responder: "Answer",
  Rever: "Review",
  "Na pesquisa, uma das nossas suposições era que muitos estudantes aceitam a resposta da IA sem conferir. Conferir é um hábito: quanto mais você faz, mais rápido fica.":
    "In our research, one of our assumptions was that many students accept the AI's answer without checking. Checking is a habit: the more you do it, the faster it gets.",
  "Jogar de novo": "Play again",
  "Sobre · Pensa Primeiro": "About · Pensa Primeiro",
  "Estudar · Pensa Primeiro": "Study · Pensa Primeiro",
  "Confira a IA · Pensa Primeiro": "Check the AI · Pensa Primeiro",
  "Painel · Pensa Primeiro": "Dashboard · Pensa Primeiro",
  "Por que este site existe": "Why this site exists",
  "O Pensa Primeiro nasceu do trabalho":
    "Pensa Primeiro was born from the project",
  ", da disciplina de Interação Humano-Computador. Pesquisamos como o uso exagerado da IA nos estudos pode diminuir a capacidade de raciocinar, criar e lembrar.":
    ", for the Human-Computer Interaction course. We researched how overusing AI for studying can reduce the ability to reason, create and remember.",
  "Baixar o trabalho em PDF ↗": "Download the project as PDF ↗",
  "O problema": "The problem",
  "A IA vira um problema quando deixa de ser apoio e passa a pensar no lugar de quem estuda. É o que a literatura chama de":
    "AI becomes a problem when it stops being support and starts thinking in place of the learner. The literature calls this",
  "descarregamento cognitivo": "cognitive offloading",
  "Gerlich (2025) ouviu 666 pessoas e encontrou relação entre o uso frequente de IA e notas mais baixas em pensamento crítico, com resultado pior justamente entre 17 e 25 anos.":
    "Gerlich (2025) surveyed 666 people and found a link between frequent AI use and lower critical thinking scores, with the worst results precisely between ages 17 and 25.",
  "O que sabíamos, supúnhamos e queríamos descobrir":
    "What we knew, assumed and wanted to find out",
  "Como o site responde a isso": "How the site answers this",
  "Nosso público são estudantes do ensino médio e da graduação, de 15 a 25 anos, que já usam IA para estudar. A ideia não é proibir a ferramenta, e sim mudar a ordem: primeiro a pessoa pensa, depois a IA ajuda.":
    "Our audience is high school and college students, aged 15 to 25, who already use AI to study. The idea is not to ban the tool, but to change the order: first the person thinks, then the AI helps.",
  "Feito por": "Made by",
  "Feito por {nome}.": "Made by {nome}.",
  "Engenharia de Software, Univille, 2026.":
    "Software Engineering, Univille, 2026.",
  Referências: "References",
  "Seu painel ainda está vazio.": "Your dashboard is still empty.",
  "Resolva a primeira pergunta e aqui aparece quanto você conseguiu fazer sem abrir a resposta.":
    "Solve your first question and this is where you'll see how much you managed without opening the answer.",
  "Seu painel": "Your dashboard",
  "Perguntas que você terminou neste navegador.":
    "Questions you finished in this browser.",
  "pergunta estudada": "question studied",
  "perguntas estudadas": "questions studied",
  "Dias seguidos com pelo menos uma pergunta, contando até hoje.":
    "Days in a row with at least one question, counting up to today.",
  "dia seguido estudando": "day in a row studying",
  "dias seguidos estudando": "days in a row studying",
  "Quantas dicas você abriu, em média, em cada pergunta. Menos dicas = mais autonomia.":
    "How many hints you opened, on average, per question. Fewer hints = more autonomy.",
  "dicas por pergunta, em média": "hints per question, on average",
  "Rodadas do Confira a IA em que você achou a frase errada, de quantas jogou.":
    "Check the AI rounds in which you found the wrong sentence, out of how many you played.",
  "erros da IA encontrados": "AI mistakes found",
  "Próximo passo": "Next step",
  "Você ainda não tentou {materia}.": "You haven't tried {materia} yet.",
  "Em {materia} você precisou da resposta. Que tal tentar de novo?":
    "In {materia} you needed the answer. How about trying again?",
  "Estudar {materia}": "Study {materia}",
  "Apaga tudo o que foi salvo neste navegador: perguntas, rodadas e conquistas.":
    "Deletes everything saved in this browser: questions, rounds and achievements.",
  "Apagar histórico": "Delete history",
  "das perguntas você resolveu sem abrir a resposta":
    "of the questions you solved without opening the answer",
  "Como você resolveu": "How you solved them",
  "Por matéria": "By subject",
  "Quanto de cada matéria você resolveu sem abrir a resposta.":
    "How much of each subject you solved without opening the answer.",
  Escola: "School",
  "Nível de ajuda que você usou": "Help level you used",
  "Quando se sentir seguro, tente uma pergunta no difícil.":
    "When you feel confident, try a question on hard.",
  "Últimas perguntas": "Latest questions",
  Matéria: "Subject",
  Dicas: "Hints",
  Nível: "Level",
  Dia: "Day",
  "Últimos 7 dias": "Last 7 days",
  "Nenhuma pergunta": "No questions",
  "Ver em tabela": "See as a table",
  "Você ainda não estudou nenhuma pergunta. Quando estudar, aqui aparece quanto resolveu sem abrir a resposta.":
    "You haven't studied any questions yet. When you do, this is where you'll see how much you solved without opening the answer.",
  "Senso crítico": "Critical thinking",
  "{achados} de {total} erros da IA encontrados no Confira a IA.":
    "{achados} of {total} AI mistakes found in Check the AI.",
  "Últimas rodadas, da mais antiga para a mais nova":
    "Latest rounds, from oldest to newest",
  "achou o erro": "found the mistake",
  "o erro passou": "the mistake slipped by",
  Conquistas: "Achievements",
  "{feitas} de {total}": "{feitas} of {total}",
  "(conquistada)": "(earned)",
  "(ainda não)": "(not yet)",
  "Ver o tour": "See the tour",
  "Me mostra: {nome}": "Show me: {nome}",
  "Bora! Abrindo {nome}…": "Let's go! Opening {nome}…",
  "Deixa que eu te mostro onde fica {nome}.":
    "Let me show you where {nome} is.",
  "Fechar dúvidas sobre o site": "Close questions about the site",
  "Dúvidas sobre o site": "Questions about the site",
  Conversa: "Conversation",
  "Você:": "You:",
  "Estudar essa pergunta": "Study this question",
  "Parafuso está pensando": "Parafuso is thinking",
  "Sua dúvida sobre o site": "Your question about the site",
  "Pergunte sobre o site…": "Ask about the site…",
  Enviar: "Send",
  "Só falo do site.": "I only talk about the site.",
  "Abri a lista de comandos.": "I opened the list of commands.",
  "Comandos de voz desligados.": "Voice commands turned off.",
  "Parei.": "Stopped.",
  "Lendo a pergunta.": "Reading the question.",
  "Nenhuma dica aberta ainda.": "No hint opened yet.",
  "Lendo as dicas.": "Reading the hints.",
  "Lendo a página. Diga “parar” para parar.":
    "Reading the page. Say “stop” to stop.",
  "Velocidade {v} vezes.": "Speed {v} times.",
  "Descendo.": "Scrolling down.",
  "Subindo.": "Scrolling up.",
  "Chamei o Parafuso.": "I called Parafuso.",
  "Não achei um campo para escrever aqui.":
    "I couldn't find a field to write in here.",
  "Escrevi: “{texto}”.": "I wrote: “{texto}”.",
  "Não achei um campo de texto aqui.": "I couldn't find a text field here.",
  "Apaguei o texto.": "I cleared the text.",
  "Escolhi a opção {n}.": "I picked option {n}.",
  "Voltando.": "Going back.",
  "“{nome}” ainda está desativado.": "“{nome}” is still disabled.",
  "Apertei “{nome}”.": "I pressed “{nome}”.",
  "Abrindo {nome}.": "Opening {nome}.",
  "O Parafuso está explicando. Diga “próximo” ou “pular tour” primeiro.":
    "Parafuso is explaining. Say “next” or “skip tour” first.",
  "Não entendi “{frase}”. Diga “ajuda” para ver os comandos.":
    "I didn't understand “{frase}”. Say “help” to see the commands.",
  "O navegador bloqueou o microfone. Libere o microfone no cadeado da barra de endereço.":
    "The browser blocked the microphone. Allow the microphone using the padlock in the address bar.",
  "Ouvindo…": "Listening…",
  "Microfone pausado": "Microphone paused",
  "diga “ajuda”": "say “help”",
  Desligar: "Turn off",
  opção: "option",
  "campo de texto": "text field",
  "controle deslizante": "slider",
  "lista de opções": "list of options",
  "seção que abre": "expandable section",
  botão: "button",
  "página atual": "current page",
  "Escrito: {texto}": "Written: {texto}",
  título: "heading",
  "Uooou… tá tudo girando…": "Whoa… everything's spinning…",
  "Código aceito! A resposta segue lacrada.":
    "Code accepted! The answer stays sealed.",
  "Bzzzt… e-e-erro…": "Bzzzt… e-e-error…",
  "Valeu! Novinho em folha.": "Thanks! Good as new.",
  "Robô segurando o cartão da resposta": "Robot holding the answer card",
  "Deixa comigo!": "Leave it to me!",
  "Passo {n} de {total}": "Step {n} of {total}",
  "Pular só esta tela ou todos os tours?":
    "Skip just this screen or all tours?",
  "Só esta tela": "Just this screen",
  "Todos os tours": "All tours",
  Voltar: "Back",
  Anterior: "Previous",
  Ouvir: "Listen",
  "Pular tour": "Skip tour",
  "Lendo nesta velocidade: {v} vezes.": "Reading at this speed: {v} times.",
  Acessibilidade: "Accessibility",
  "(voz ligada)": "(voice on)",
  "Fale o nome de um botão e ele é apertado. Usa o reconhecimento de voz do Google, no navegador.":
    "Say the name of a button and it gets pressed. Uses Google's speech recognition, in the browser.",
  "Este navegador não reconhece voz. Use o Chrome ou o Edge.":
    "This browser doesn't recognize speech. Use Chrome or Edge.",
  "Comandos de voz": "Voice commands",
  "O que dá para falar": "What you can say",
  "Fala sozinho o que aparece: página nova, retorno da conferência, dicas e o tour.":
    "Reads out on its own whatever shows up: a new page, check results, hints and the tour.",
  "Narrar tudo em voz alta": "Read everything aloud",
  "Fala o que está embaixo do mouse e o que recebe o foco do Tab: nome, tipo e estado.":
    "Reads what's under the mouse and whatever gets Tab focus: name, type and state.",
  "Ler ao passar o mouse": "Read on mouse hover",
  "Ouvir a página inteira": "Listen to the whole page",
  "Lê do começo ao fim, destacando o trecho. Esc para.":
    "Reads from start to finish, highlighting each part. Esc stops.",
  Parar: "Stop",
  Voz: "Voice",
  "As vozes do Pensa Primeiro são neurais, soam como gente e chegam a 5×. Na primeira vez baixam uns 90 MB (depois ficam guardadas neste navegador). As do navegador não baixam nada.":
    "Pensa Primeiro's voices are neural, sound like real people and go up to 5×. The first time they download about 90 MB (then they're kept in this browser). Browser voices don't download anything.",
  "Vozes do Pensa Primeiro (neurais)": "Pensa Primeiro voices (neural)",
  "Vozes do navegador": "Browser voices",
  Automática: "Automatic",
  "a melhor do navegador": "the browser's best",
  "mais natural": "most natural",
  "do navegador": "from the browser",
  Testar: "Test",
  "Baixando a voz: {p}%": "Downloading the voice: {p}%",
  "Abrindo a voz…": "Opening the voice…",
  "✓ Voz pronta e guardada neste navegador.":
    "✓ Voice ready and saved in this browser.",
  "Não deu para abrir a voz neural ({erro}). Enquanto isso, o site usa a voz do navegador.":
    "Couldn't open the neural voice ({erro}). Meanwhile, the site uses the browser's voice.",
  "Velocidade da leitura:": "Reading speed:",
  "{v} vezes": "{v} times",
  "Esta voz só vai até {v}, então vai ler nessa velocidade. Para ouvir mais rápido, escolha uma voz do Pensa Primeiro (vai até 5×).":
    "This voice only goes up to {v}, so it will read at that speed. To listen faster, choose a Pensa Primeiro voice (goes up to 5×).",
  Tema: "Theme",
  Idioma: "Language",
  "Tamanho do texto": "Text size",
  "Alto contraste": "High contrast",
  "Para as animações do site e dos robôs.":
    "Stops the site's and the robots' animations.",
  "Menos animação": "Less animation",
  "Na primeira vez em cada tela, o robozinho explica como ela funciona.":
    "The first time on each screen, the little robot explains how it works.",
  "Parafuso explica as telas novas": "Parafuso explains new screens",
  "Atalhos de teclado": "Keyboard shortcuts",
  "Chamar o Parafuso (tour)": "Call Parafuso (tour)",
  Fechar: "Close",
  "Tá aqui: {nome}": "Right here: {nome}",
  "{nome} fica aqui no menu": "{nome} is here in the menu",
  "{nome} fica no {pagina}": "{nome} is in {pagina}",
  "Primeiro abre o {pagina} aqui no menu. Quer que eu te leve e mostre?":
    "First open {pagina} here in the menu. Want me to take you there and show you?",
  "Nível de ajuda": "Help level",
  Progresso: "Progress",
  "Ir para: {nome}": "Go to: {nome}",
  Principal: "Main",
  "O microfone está bloqueado. Libere no cadeado da barra de endereço.":
    "The microphone is blocked. Allow it using the padlock in the address bar.",
  "Não ouvi nada. Tente de novo, mais perto do microfone.":
    "I didn't hear anything. Try again, closer to the microphone.",
  "Sem internet para o reconhecimento de voz.":
    "No internet for speech recognition.",
  "Pode falar… diga “conferir” quando terminar.":
    "Go ahead… say “check” when you're done.",
  "Pode falar…": "Go ahead…",
  "Clique para parar de ditar.": "Click to stop dictating.",
  "Fale e eu escrevo em {campo}.": "Speak and I'll write in {campo}.",
  "Parar de ouvir": "Stop listening",
  "Ouvi “{fala}”: escolhi a frase {n}.":
    "I heard “{fala}”: I picked sentence {n}.",
  "Não entendi “{fala}”. Diga o número da frase, de 1 a {total}.":
    "I didn't understand “{fala}”. Say the sentence number, from 1 to {total}.",
  "Ouvindo… diga o número da frase": "Listening… say the sentence number",
  "Responder por voz": "Answer by voice",
  "Volta para a tela anterior": "Back to the previous screen",
  "E aí! Eu sou o Parafuso.": "Hey there! I'm Parafuso.",
  "Sou o robozinho da manutenção daqui. Vou te mostrar o site em uns 30 segundos, mais rápido que um story. Bora?":
    "I'm the little maintenance robot around here. I'll show you the site in about 30 seconds, faster than a story. Ready?",
  "Bora!": "Let's go!",
  "Aqui você estuda de verdade": "This is where you really study",
  "Escolhe uma pergunta, escreve o seu chute e só depois pede dica. A resposta fica lacrada até o fim. Nada de spoiler.":
    "Pick a question, write your guess and only then ask for a hint. The answer stays sealed until the end. No spoilers.",
  "Caça ao erro da IA": "Hunt for the AI's mistake",
  "Aqui o jogo vira: a IA responde e você descobre onde ela errou. Spoiler: ela erra mais do que parece.":
    "Here the game flips: the AI answers and you find where it went wrong. Spoiler: it's wrong more often than it looks.",
  "O seu placar": "Your scoreboard",
  "Quantas você resolveu sozinho, quantas precisou de dica e as conquistas. Fica tudo só no seu navegador, ninguém mais vê.":
    "How many you solved on your own, how many needed a hint, and your achievements. It all stays in your browser, nobody else sees it.",
  "Do seu jeito": "Your way",
  "Prefere falar em vez de digitar? Ouvir em vez de ler? Aqui tem comandos de voz, leitura em voz alta, letra maior e menos animação. E dá para me chamar de novo por aqui.":
    "Rather talk than type? Listen than read? Here you've got voice commands, read-aloud, bigger text and less animation. And you can call me again from here.",
  "Esse é o chefe": "That's the boss",
  "Ele guarda o cartão da resposta e foge de quem tenta pegar. Só não clica demais nele… quem conserta depois sou eu.":
    "He guards the answer card and dodges anyone who tries to grab it. Just don't click him too much… I'm the one who has to fix him afterwards.",
  "Pronto, é isso!": "Done, that's it!",
  "A regra é uma só: pensa primeiro. Errar faz parte, eu tô aqui pra isso.":
    "There's only one rule: think first. Getting it wrong is part of it, I'm here for that.",
  "Explorar sozinho": "Explore on my own",
  "Primeiro, a pergunta": "First, the question",
  "Lê com calma. Se preferir, aperta “Ouvir” que eu leio pra você.":
    "Read it calmly. If you prefer, press “Listen” and I'll read it to you.",
  "O seu chute vai aqui": "Your guess goes here",
  "Escreve o que você acha, mesmo sem certeza. Se preferir, aperta “Falar a resposta” e fala. Ninguém vai te julgar, eu juro.":
    "Write what you think, even if you're not sure. If you prefer, press “Say the answer” and talk. Nobody's judging you, I promise.",
  "Quanta ajuda você quer?": "How much help do you want?",
  "Fácil dá pistas mais diretas. Difícil é pra quem curte um desafio. Dá para trocar quando quiser.":
    "Easy gives more direct clues. Hard is for those who like a challenge. You can switch whenever you want.",
  "Escreveu? Confere!": "Wrote it? Check it!",
  "Primeiro o site confere sozinho; se precisar, chama a IA. Ela nunca entrega a resposta, só diz se você tá no caminho.":
    "First the site checks on its own; if needed, it calls the AI. It never gives away the answer, it just tells you if you're on the right track.",
  "Travou?": "Stuck?",
  "Pede uma dica. Elas vêm de pouquinho em pouquinho, pra você chegar lá por conta própria.":
    "Ask for a hint. They come little by little, so you get there on your own.",
  "Entendi, bora!": "Got it, let's go!",
  "Antes de tudo: quanta ajuda?": "First things first: how much help?",
  "Escolhe o nível aqui. Dá para mudar depois, até no meio de uma pergunta.":
    "Pick the level here. You can change it later, even in the middle of a question.",
  "Matemática, Biologia, Português, Física, Química… Toca numa pergunta para começar.":
    "Math, Biology, English, Physics, Chemistry… Tap a question to start.",
  "Curte código?": "Into code?",
  "Sua própria dúvida": "Your own question",
  "Não achou a pergunta que queria? Escreve a sua aqui e eu te ajudo com dicas de método.":
    "Didn't find the question you wanted? Write yours here and I'll help with method hints.",
  "As dicas moram aqui": "The hints live here",
  "Elas começam fechadas. Cada uma abre só quando você pede, uma de cada vez.":
    "They start closed. Each one only opens when you ask, one at a time.",
  "Pediu, abriu": "Ask and it opens",
  "Esse botão abre a próxima dica. Tenta pensar um pouquinho antes de apertar, combinado?":
    "This button opens the next hint. Try thinking a little before pressing it, deal?",
  "A resposta lacrada": "The sealed answer",
  "Ela só libera depois das dicas. Se abrir, tudo bem: fica registrado no seu painel.":
    "It only unlocks after the hints. If you open it, that's fine: it's recorded on your dashboard.",
  "Corrige e confere de novo": "Fix it and check again",
  "Leu a dica? Ajusta a sua tentativa aqui do lado e confere outra vez. Dá para falar a resposta também.":
    "Read the hint? Adjust your attempt here on the side and check again. You can also say your answer.",
  "Entendi!": "Got it!",
  "Um aluno perguntou…": "A student asked…",
  "…e a IA respondeu. Parece certo, né? Spoiler: tem uma frase errada.":
    "…and the AI answered. Looks right, huh? Spoiler: one sentence is wrong.",
  "Caça ao erro": "Mistake hunt",
  "Toca na frase que está errada. Pode usar as teclas 1 a 4 também.":
    "Tap the sentence that's wrong. You can also use keys 1 to 4.",
  "Ou responde falando": "Or answer by talking",
  "Aperta aqui e fala o número da frase, tipo “frase dois”, ou um pedaço dela.":
    "Press here and say the sentence number, like “sentence two”, or a piece of it.",
  "O placar": "The scoreboard",
  "São 4 rodadas. Dá para ir e voltar entre elas quando quiser.":
    "There are 4 rounds. You can go back and forth between them whenever you want.",
  "Bora caçar!": "Let's hunt!",
  "Seus números": "Your numbers",
  "Quantas perguntas você estudou, dias seguidos e quantas dicas usa em média.":
    "How many questions you studied, days in a row and how many hints you use on average.",
  "Sozinho, com dicas, precisando da resposta… A meta é ver a parte do “sozinho” crescer.":
    "On your own, with hints, needing the answer… The goal is to see the “on your own” part grow.",
  "Uns marcos para comemorar. Quantas você já pegou?":
    "A few milestones to celebrate. How many have you got?",
  "Quer recomeçar?": "Want to start over?",
  "Aqui apaga tudo o que ficou salvo neste navegador. Só aperta se tiver certeza!":
    "This deletes everything saved in this browser. Only press it if you're sure!",
  "Valeu, Parafuso!": "Thanks, Parafuso!",
  Início: "Home",
  Estudar: "Study",
  "Perguntas da escola": "School questions",
  "Perguntas de programação": "Programming questions",
  "Pergunta livre": "Your own question",
  Painel: "Dashboard",
  "As conquistas aparecem no Painel depois que você resolve a primeira pergunta.":
    "Achievements show up on the Dashboard after you solve your first question.",
  "O gráfico da semana aparece no Painel depois da primeira pergunta.":
    "The week's chart shows up on the Dashboard after your first question.",
  "Ainda não tem nada salvo para apagar.":
    "There's nothing saved to delete yet.",
  Sobre: "About",
  "E aí! Sou o Parafuso. Pode perguntar qualquer coisa sobre o site: como funciona, onde fica cada parte, como ligar a leitura em voz alta…":
    "Hey there! I'm Parafuso. Ask me anything about the site: how it works, where each part is, how to turn on read-aloud…",
  "Tamo junto! Se travar em alguma coisa do site, é só chamar.":
    "Got your back! If you get stuck on anything on the site, just call.",
  "Sou o Parafuso, o robozinho da manutenção daqui. Eu explico o site e te levo até as partes dele. Para estudar, o lugar é o Estudar: lá a ajuda vem em dicas, sem entregar a resposta.":
    "I'm Parafuso, the little maintenance robot around here. I explain the site and take you to its parts. For studying, the place is Study: there the help comes as hints, without giving away the answer.",
  "É simples: você escolhe uma pergunta, escreve o seu chute primeiro e só depois pede dica. As dicas vêm aos poucos e a resposta fica lacrada até o fim. O site confere a sua tentativa sem entregar a resposta.":
    "It's simple: you pick a question, write your guess first and only then ask for a hint. The hints come little by little and the answer stays sealed until the end. The site checks your attempt without giving away the answer.",
  "A resposta fica lacrada para você tentar primeiro. Ela libera depois das dicas: no Fácil, depois da primeira; no Médio, depois de todas; no Difícil, depois das duas que existem.":
    "The answer stays sealed so you try first. It unlocks after the hints: on Easy, after the first one; on Medium, after all of them; on Hard, after the two that exist.",
  "As dicas abrem uma de cada vez, só quando você pede. Depois de abrir, dá para ocultar de novo para tentar sem olhar. O Painel conta quantas você usou.":
    "Hints open one at a time, only when you ask. After opening them, you can hide them again to try without looking. The Dashboard counts how many you used.",
  "O nível de ajuda muda quanta ajuda o site dá. Fácil: pistas mais diretas e a resposta abre cedo. Médio: pistas curtas. Difícil: só duas dicas e nenhuma pista de conteúdo. Dá para trocar quando quiser.":
    "The help level changes how much help the site gives. Easy: more direct clues and the answer opens early. Medium: short clues. Hard: only two hints and no content clues. You can switch whenever you want.",
  "Quando você clica em “Conferir minha resposta”, primeiro o próprio site confere. Se ele não tiver certeza, chama a IA (Gemini), que diz se você está no caminho, mas nunca entrega a resposta.":
    "When you click “Check my answer”, the site checks first on its own. If it's not sure, it calls the AI (Gemini), which tells you if you're on track but never gives away the answer.",
  "No Estudar, lá embaixo, tem “Outra dúvida”: você escreve a sua pergunta e o site te ajuda com dicas de método, sem dar a resposta pronta.":
    "In Study, at the bottom, there's “Another question”: you write your question and the site helps with method hints, without giving a ready answer.",
  "No Confira a IA o jogo vira: a IA responde uma pergunta e uma das frases está errada. Você acha qual. São 4 rodadas.":
    "In Check the AI the game flips: the AI answers a question and one of the sentences is wrong. You find which. There are 4 rounds.",
  "As conquistas ficam no Painel. São 7, e cada uma é um marco, tipo resolver sem abrir dica.":
    "Achievements are on the Dashboard. There are 7, and each one is a milestone, like solving without opening a hint.",
  "O Painel mostra quantas você resolveu sozinho, quantas precisou de dica ou da resposta, os últimos 7 dias, as matérias e as conquistas.":
    "The Dashboard shows how many you solved on your own, how many needed a hint or the answer, the last 7 days, the subjects and your achievements.",
  "No fim do Painel tem o botão “Apagar histórico”. Ele apaga tudo o que foi salvo neste navegador.":
    "At the end of the Dashboard there's the “Delete history” button. It deletes everything saved in this browser.",
  "Não tem login: o seu progresso fica salvo só neste navegador, ninguém mais vê. Por isso, em outro aparelho ou em aba anônima ele não aparece.":
    "There's no login: your progress is saved only in this browser, nobody else sees it. That's why it doesn't show up on another device or in a private window.",
  "No botão Acessibilidade, no topo, dá para ligar comandos de voz, narrar tudo em voz alta, ler ao passar o mouse, ouvir a página inteira e escolher a voz e a velocidade (até 5×).":
    "The Accessibility button, at the top, lets you turn on voice commands, read everything aloud, read on mouse hover, listen to the whole page and choose the voice and speed (up to 5×).",
  "No botão Acessibilidade, no topo, tem tema claro ou escuro, texto maior, alto contraste, menos animação, a lista de atalhos de teclado e as opções de voz.":
    "The Accessibility button, at the top, has light or dark theme, bigger text, high contrast, less animation, the keyboard shortcuts and the voice options.",
  "Bora! Vou te mostrar o site de novo, balão por balão.":
    "Let's go! I'll show you the site again, bubble by bubble.",
  "O site é o protótipo do trabalho “Desinteligência Humana”, de Interação Humano-Computador da Univille. A página Sobre conta a pesquisa, os dados e quem fez.":
    "The site is the prototype of the project “Desinteligência Humana”, for Human-Computer Interaction at Univille. The About page covers the research, the data and who made it.",
  "Funciona sim, direto no navegador do celular, sem instalar nada. Só lembra: o progresso fica salvo no aparelho em que você estudou.":
    "It sure does, right in your phone's browser, nothing to install. Just remember: your progress is saved on the device you studied on.",
  "É de graça e sem cadastro. É um protótipo de trabalho da faculdade.":
    "It's free and needs no sign-up. It's a college project prototype.",
  "A conferência das tentativas usa o Gemini, do Google, mas com regras para nunca entregar a resposta. As dicas foram escritas pelo grupo. A ideia é a IA te ajudar a pensar, não pensar por você.":
    "Checking your attempts uses Google's Gemini, but with rules so it never gives away the answer. The hints were written by the team. The idea is for AI to help you think, not think for you.",
  "Poxa! Tenta recarregar a página (Ctrl+Shift+R). Se a conferência disser que está sem IA agora, use as dicas e o botão “Acho que acertei”.":
    "Oops! Try reloading the page (Ctrl+Shift+R). If the check says there's no AI right now, use the hints and the “I think I got it” button.",
  "Não conta pra ninguém… mas o robô do início não gosta de muito clique. E dizem que ele dança se você souber o código certo. ↑↑↓↓…":
    "Don't tell anyone… but the robot on the home page doesn't like too many clicks. And they say he dances if you know the right code. ↑↑↓↓…",
  Fácil: "Easy",
  "Pistas mais diretas. A resposta abre depois da primeira dica.":
    "More direct clues. The answer opens after the first hint.",
  Médio: "Medium",
  "Pistas curtas. A resposta abre depois de todas as dicas.":
    "Short clues. The answer opens after all the hints.",
  Difícil: "Hard",
  "Sem pistas de conteúdo, só duas dicas e nada de explicação pronta.":
    "No content clues, only two hints and no ready-made explanation.",
  "Tem algo certo aí, mas ainda falta uma parte. Releia a pergunta com calma.":
    "Something there is right, but a part is still missing. Reread the question calmly.",
  "Releia o enunciado com calma e tente outro caminho.":
    "Reread the question calmly and try another way.",
  "Resolvi sozinho": "Solved on my own",
  "Resolvi com dicas": "Solved with hints",
  "Precisei da resposta": "Needed the answer",
  "Primeira tentativa": "First attempt",
  "Terminou a primeira pergunta.": "Finished your first question.",
  "Por conta própria": "On your own",
  "Resolveu uma pergunta sem abrir dica.":
    "Solved a question without opening a hint.",
  "Três seguidas": "Three in a row",
  "Estudou três dias seguidos.": "Studied three days in a row.",
  Curioso: "Curious",
  "Estudou cinco matérias diferentes.": "Studied five different subjects.",
  Programador: "Programmer",
  "Resolveu três perguntas de programação.":
    "Solved three programming questions.",
  "Modo difícil": "Hard mode",
  "Resolveu uma pergunta no nível difícil.": "Solved a question on hard.",
  "Olho de revisor": "Proofreader's eye",
  "Achou quatro erros no Confira a IA.": "Found four mistakes in Check the AI.",
  "R$ 60. A conta fecha: 80 menos o desconto de 20.":
    "R$ 60. It adds up: 80 minus the 20 discount.",
  "Você achou o valor do desconto (R$ 20). Falta tirar ele do preço original.":
    "You found the discount amount (R$ 20). Now subtract it from the original price.",
  "Cuidado: 25% não é o mesmo que R$ 25. Descubra quanto é 25% de 80 antes de subtrair.":
    "Careful: 25% is not the same as R$ 25. Figure out what 25% of 80 is before subtracting.",
  "Ainda não bate. Calcule quanto vale o desconto e depois o preço que sobra.":
    "Doesn't add up yet. Work out how much the discount is, then the price that's left.",
  "75 km/h: 150 km divididos por 2 horas.":
    "75 km/h: 150 km divided by 2 hours.",
  "Parece que você multiplicou. Pense assim: em uma hora, quantos quilômetros ele anda?":
    "Looks like you multiplied. Think of it this way: in one hour, how many kilometers does it go?",
  "Ainda não bate. Que conta junta a distância e o tempo?":
    "Doesn't add up yet. Which calculation combines distance and time?",
  "Sem luz não há fotossíntese, e sem ela a planta não produz o próprio alimento.":
    "No light means no photosynthesis, and without it the plant can't make its own food.",
  "Isso, a falta de luz é a causa. Agora explique o que a luz faz pela planta.":
    "Yes, the lack of light is the cause. Now explain what light does for the plant.",
  "Você lembrou da fotossíntese. O que falta no quarto escuro para ela acontecer?":
    "You remembered photosynthesis. What's missing in the dark room for it to happen?",
  "A água não é o problema aqui: o quarto escuro tira outra coisa da planta.":
    "Water isn't the problem here: the dark room takes something else away from the plant.",
  "Ainda não chegou lá. Pense no que muda para a planta quando fica no escuro.":
    "Not there yet. Think about what changes for the plant when it's in the dark.",
  '"Vou à escola": a preposição "a" (ir a) se junta ao artigo "a" (a escola).':
    '"Vou à escola": the preposition "a" (ir a) joins the article "a" (a escola).',
  'Certo, é com crase. Agora explique o porquê: o que se junta naquele "a"?':
    'Right, it takes the crase. Now explain why: what joins together in that "a"?',
  'Teste com uma palavra masculina: "vou ao colégio". O que isso mostra sobre "escola"?':
    'Try a masculine word: "vou ao colégio". What does that show about "escola"?',
  "Ainda não. Escolha uma das duas frases e explique por quê.":
    "Not yet. Pick one of the two sentences and explain why.",
  "O gelo é menos denso que a água líquida, por isso boia.":
    "Ice is less dense than liquid water, so it floats.",
  "É o contrário: se o gelo fosse mais denso, afundaria.":
    "It's the other way around: if ice were denser, it would sink.",
  "Densidade é o caminho. O gelo é mais ou menos denso que a água?":
    "Density is the way. Is ice more or less dense than water?",
  "Está no caminho: o gelo ocupa mais espaço. O que muda quando a mesma quantidade de matéria ocupa mais espaço?":
    "You're on track: ice takes up more space. What changes when the same amount of matter takes up more space?",
  "Mais leve em que sentido? Um quilo de gelo pesa o mesmo que um quilo de água. Então o que é diferente entre eles?":
    "Lighter in what sense? A kilo of ice weighs the same as a kilo of water. So what's different between them?",
  "Ainda não. Pense no que faz uma coisa boiar e outra afundar.":
    "Not yet. Think about what makes one thing float and another sink.",
  "Você citou mudanças importantes. Foi isso que tirou o Brasil da condição de só colônia.":
    "You mentioned important changes. That's what lifted Brazil out of being just a colony.",
  "Bom começo. Cite mais uma mudança: no comércio, nas instituições ou no status do Brasil.":
    "Good start. Mention one more change: in trade, in institutions or in Brazil's status.",
  "Ainda não. O que mudou quando a sede do império passou a ficar no Brasil?":
    "Not yet. What changed when the seat of the empire moved to Brazil?",
  "A tag <link> liga arquivos (como o CSS) à página, mas não cria um link clicável.":
    "The <link> tag connects files (like CSS) to the page, but it doesn't create a clickable link.",
  '<a href="…">: a tag <a> cria o link e o href guarda o endereço.':
    '<a href="…">: the <a> tag creates the link and href holds the address.',
  "O atributo está certo. E qual é a tag?":
    "The attribute is right. And what's the tag?",
  "A tag está certa. Falta dizer qual atributo guarda o endereço.":
    "The tag is right. Now say which attribute holds the address.",
  "Ainda não. Pense na tag mais curta do HTML.":
    "Not yet. Think of the shortest tag in HTML.",
  "Isso: padding é o espaço de dentro da borda, margin é o de fora.":
    "Yes: padding is the space inside the border, margin is the space outside.",
  "Está trocado. Coloque um fundo colorido e veja qual espaço fica pintado.":
    "It's swapped. Add a background color and see which space gets painted.",
  "Uma das partes está certa. Falta explicar a outra.":
    "One of the parts is right. Now explain the other.",
  "Ainda não. Pense numa caixa com borda: um espaço fica de um lado da borda, o outro, do outro lado.":
    "Not yet. Picture a box with a border: one space is on one side of the border, the other on the other side.",
  "0, 1 e 2: o range(3) começa no 0 e para antes do 3.":
    "0, 1 and 2: range(3) starts at 0 and stops before 3.",
  "Quase! Confira se o último número entra ou não.":
    "Almost! Check whether the last number is included or not.",
  "Confira em que número o range começa a contar.":
    "Check which number range starts counting from.",
  "Ainda não. Quantas vezes o print roda, e com quais valores?":
    "Not yet. How many times does print run, and with which values?",
  '"53": com texto no meio, o + junta em vez de somar.':
    '"53": with text in the mix, + joins instead of adding.',
  "Repare nas aspas em volta do 5: ele é um número ou um texto?":
    "Look at the quotes around the 5: is it a number or text?",
  "Ainda não. Olhe com atenção os dois valores que estão sendo somados.":
    "Not yet. Look closely at the two values being added.",
  'Isso: idade é number, então não aceita a string "vinte".':
    'Yes: age is a number, so it doesn\'t accept the string "twenty".',
  "Isso, dá erro. Consegue dizer por quê?":
    "Yes, it's an error. Can you say why?",
  "Repare no que vem depois dos dois-pontos na primeira linha.":
    "Look at what comes after the colon on the first line.",
  "Ainda não. O que o TypeScript confere antes de rodar o código?":
    "Not yet. What does TypeScript check before running the code?",
  "Quase! Repare no tipo das variáveis: um int guarda casas decimais?":
    "Almost! Look at the variables' type: can an int hold decimals?",
  "3: divisão entre ints descarta a parte decimal.":
    "3: division between ints throws away the decimal part.",
  "Ainda não. Faça a conta 7 / 2 e depois pense no tipo das variáveis.":
    "Not yet. Do 7 / 2 and then think about the variables' type.",
  "2: o % devolve o resto da divisão (17 = 5 × 3 + 2).":
    "2: % returns the remainder of the division (17 = 5 × 3 + 2).",
  "O % não devolve o resultado da divisão. Pense em outra coisa que a conta armada mostra.":
    "% doesn't return the result of the division. Think of something else long division shows.",
  "Ainda não. Faça a conta armada de 17 dividido por 5.":
    "Not yet. Do the long division of 17 by 5.",
  "30: x vira 15 e depois 30.": "30: x becomes 15 and then 30.",
  "Você fez a segunda linha. Falta a última.":
    "You did the second line. The last one is missing.",
  "Cada linha usa o valor que x já tem. Faça uma linha de cada vez.":
    "Each line uses the value x already has. Do one line at a time.",
  "Ainda não. Siga as linhas de cima para baixo, anotando o valor de x.":
    "Not yet. Follow the lines from top to bottom, writing down x's value.",
  '"Its tail": "its" é o possessivo; "it\'s" quer dizer "it is".':
    '"Its tail": "its" is the possessive; "it\'s" means "it is".',
  'Isso, é "its". Agora explique o porquê: o que o apóstrofo indica?':
    'Yes, it\'s "its". Now explain why: what does the apostrophe indicate?',
  'Leia "it\'s" como duas palavras: "it is tail" faz sentido?':
    'Read "it\'s" as two words: does "it is tail" make sense?',
  "Vamos manter a conversa no clima de estudo. Pode reescrever com outras palavras?":
    "Let's keep the conversation about studying. Could you rewrite it in other words?",
  "A conferência não entrega a resposta, mas as dicas podem ajudar. Escreva o que você acha e eu confiro.":
    "The check doesn't give away the answer, but the hints can help. Write what you think and I'll check it.",
  "Escreva uma dúvida de alguma matéria, do jeito que você perguntaria na aula.":
    "Write a question about a subject, the way you'd ask it in class.",
  "Escreva a pergunta com um pouco mais de detalhe, com pelo menos três palavras.":
    "Write the question with a bit more detail, at least three words.",
  "A conferência com IA não está ligada neste site.":
    "AI checking isn't turned on for this site.",
  "Muitas conferências em pouco tempo. Respire um pouco, revise a tentativa e tente de novo daqui a um minuto.":
    "Too many checks in a short time. Take a breath, review your attempt and try again in a minute.",
  "Não foi possível falar com a IA agora.": "Couldn't reach the AI right now.",
  Automático: "Automatic",
  Claro: "Light",
  Escuro: "Dark",
  Normal: "Normal",
  Grande: "Large",
  Maior: "Larger",
  Matemática: "Math",
  Biologia: "Biology",
  Português: "Portuguese",
  Física: "Physics",
  Química: "Chemistry",
  História: "History",
  "Reescreva a pergunta com as suas palavras. O que exatamente ela pede: um número, uma explicação ou uma escolha?":
    "Rewrite the question in your own words. What exactly is it asking for: a number, an explanation or a choice?",
  "Liste o que o enunciado já te dá e o que você já sabe sobre o assunto. Qual conceito da matéria tem a ver com isso?":
    "List what the question already gives you and what you already know about the topic. Which concept from the subject relates to it?",
  "Tente um caso mais simples ou um exemplo parecido que você já viu em aula. Depois volte e compare com a sua tentativa.":
    "Try a simpler case or a similar example you've seen in class. Then come back and compare it with your attempt.",
  "Você tenta": "You try",
  "A IA dá dicas": "The AI gives hints",
  "Você resolve": "You solve it",
  "Escolher uma pergunta": "Pick a question",
  "Escrever a minha": "Write my own",
  "Tem uma dúvida que não está na lista? Escreva a sua e receba dicas de método: como reler o enunciado, o que listar, por onde começar.":
    "Got a question that's not on the list? Write yours and get method hints: how to reread the question, what to list, where to start.",
  "Testar meu olhar": "Test my eye",
  "Respostas que parecem certas, mas têm uma frase errada. Seu trabalho é achar qual, como um revisor desconfiado.":
    "Answers that look right but have one wrong sentence. Your job is to find it, like a suspicious proofreader.",
  "Mostra quanto você resolveu sem abrir a resposta e quantos erros da IA encontrou. Fica salvo só no seu navegador.":
    "Shows how much you solved without opening the answer and how many AI mistakes you found. It's saved only in your browser.",
  "Escolha do problema": "Choosing the problem",
  "Entre cinco problemas do dia a dia, a dependência da IA nos estudos foi o que mais apareceu na nossa rotina.":
    "Out of five everyday problems, depending on AI for studying was the one that showed up most in our routine.",
  "Matriz CSD": "CSD matrix",
  Entrevistas: "Interviews",
  "Roteiro de oito perguntas abertas com estudantes de 15 a 25 anos que usam IA para estudar.":
    "A script of eight open questions with students aged 15 to 25 who use AI to study.",
  Protótipo: "Prototype",
  "Este site, desenhado para responder à pergunta que ficou: como a IA pode ajudar a pensar, em vez de pensar por nós?":
    "This site, designed to answer the question that remained: how can AI help us think, instead of thinking for us?",
  "dos alunos do ensino médio que usam internet recorrem à IA generativa em pesquisas escolares":
    "of high school students who use the internet turn to generative AI for school research",
  "dos alunos receberam alguma orientação da escola sobre como usar essas ferramentas":
    "of students got some guidance from school on how to use these tools",
  "dos estudantes brasileiros de 15 anos usam IA toda semana para aprender":
    "of 15-year-old Brazilian students use AI every week to learn",
  Certezas: "Certainties",
  "A IA pode ser usada como ferramenta de apoio aos estudos.":
    "AI can be used as a study support tool.",
  "É importante verificar as informações que a IA fornece.":
    "It's important to verify the information AI provides.",
  Suposições: "Assumptions",
  "O uso excessivo pode aumentar a dependência da ferramenta.":
    "Excessive use can increase dependence on the tool.",
  "Alguns estudantes aceitam respostas da IA sem verificar se estão corretas.":
    "Some students accept AI answers without checking whether they're correct.",
  Dúvidas: "Doubts",
  "Os estudantes conseguem fazer as atividades sem IA?":
    "Can students do their assignments without AI?",
  "Como a IA poderia ajudar os estudantes a pensar por conta própria?":
    "How could AI help students think for themselves?",
  "Tentativa obrigatória": "Mandatory attempt",
  "Dicas em níveis": "Hints in levels",
  "Painel de autonomia": "Autonomy dashboard",
  "Dica 1": "Hint 1",
  "Dica 2": "Hint 2",
  Explicação: "Explanation",
  "Dica 3": "Hint 3",
  "Nenhuma dica usada. Foi tudo seu.": "No hints used. It was all you.",
  "Você usou {usadas} de {total} dicas e chegou lá por conta própria.":
    "You used {usadas} of {total} hints and got there on your own.",
  "Tudo bem precisar da resposta. Tente outra pergunta e veja se consegue abrir menos dicas.":
    "It's fine to need the answer. Try another question and see if you can open fewer hints.",
  "Faz parte. Anote a dúvida e leve para a aula ou para o material da matéria: chegar com a pergunta certa já é meio caminho.":
    "It happens. Write down your doubt and take it to class or to the subject material: showing up with the right question is already halfway there.",
  "Quase lá.": "Almost there.",
  "Ainda não bate.": "Doesn't add up yet.",
  "Sem conferência agora.": "No checking right now.",
  "Só um detalhe.": "Just one detail.",
  "Resposta conferida pela IA (Gemini): está certa.":
    "Answer checked by the AI (Gemini): it's right.",
  "Resposta conferida pelo verificador do site: está certa.":
    "Answer checked by the site's checker: it's right.",
  "Você abriu a resposta. Compare com o que escreveu, logo abaixo.":
    "You opened the answer. Compare it with what you wrote, just below.",
  "Pergunta livre sem resposta pronta: confira com o material da aula.":
    "Your own question has no ready answer: check it against your class material.",
  "Você marcou como resolvida, mas a conferência não confirmou. Compare com a resposta abaixo.":
    "You marked it as solved, but the check didn't confirm it. Compare with the answer below.",
  "Ei! Primeiro tenta.": "Hey! Try first.",
  "A resposta tá guardada.": "The answer's locked away.",
  "Errar faz parte!": "Mistakes are part of it!",
  "Já escreveu sua tentativa?": "Did you write your attempt?",
  "Pensa comigo…": "Think with me…",
  "Uma dica de cada vez.": "One hint at a time.",
  "Cócegas não valem!": "No tickling allowed!",
  "Tá bom, tá bom… mas tenta antes!": "Okay, okay… but try first!",
  "Tab / Shift+Tab": "Tab / Shift+Tab",
  "Enter ou Espaço": "Enter or Space",
  "“Estudar”, “Painel”, “Início”…": "“Study”, “Dashboard”, “Home”…",
  "vai para a página": "goes to the page",
  "O texto de um botão": "A button's text",
  "aperta o botão (ex.: “conferir minha resposta”)":
    "presses the button (e.g. “check my answer”)",
  "“Escrever …”": "“Write …”",
  "escreve no campo de texto": "types in the text field",
  "“Apagar tudo”": "“Clear all”",
  "limpa o campo de texto": "clears the text field",
  "“Ler a pergunta” / “Ler a página”": "“Read the question” / “Read the page”",
  "lê em voz alta": "reads aloud",
  "“Parar”": "“Stop”",
  "para a leitura": "stops reading",
  "“Mais rápido” / “Mais devagar”": "“Faster” / “Slower”",
  "muda a velocidade da fala": "changes the speech speed",
  "“Descer” / “Subir”": "“Scroll down” / “Scroll up”",
  "rola a página": "scrolls the page",
  "“Opção 2”": "“Option 2”",
  "escolhe a alternativa no Confira a IA": "picks the answer in Check the AI",
  "“Voltar”": "“Back”",
  "volta uma etapa": "goes back one step",
  "“Tour”": "“Tour”",
  "o Parafuso explica o site de novo": "Parafuso explains the site again",
  "“Desligar voz”": "“Turn off voice”",
  "desliga os comandos": "turns off the commands",
  Escolher: "Choose",
  Tentar: "Try",
  "Como o site funciona?": "How does the site work?",
  "Onde vejo meu progresso?": "Where do I see my progress?",
  "Me mostra a pergunta livre": "Show me the free question",
  "Como ligo a leitura em voz alta?": "How do I turn on read-aloud?",
  "E aí! Sou o Parafuso. Tiro dúvidas sobre o site e te levo até qualquer parte dele. Pergunta aí!":
    "Hey there! I'm Parafuso. I answer questions about the site and take you to any part of it. Ask away!",
  "Vamos manter a conversa tranquila? Me pergunta sobre o site que eu ajudo.":
    "Let's keep things friendly? Ask me about the site and I'll help.",
  "Não entendi. Pode escrever de outro jeito? Pergunta sobre o site, tipo “onde vejo meu progresso?”.":
    "I didn't get that. Could you write it another way? Ask about the site, like “where do I see my progress?”.",
  "Fiquei sem conexão agora. Tenta de novo daqui a pouco.":
    "I lost the connection. Try again in a bit.",
  Próximo: "Next",
  "Valeu!": "Thanks!",
  "Me leva lá": "Take me there",
  "Valeu, deixa": "Thanks, no need",
  "Achei! Se precisar de mais alguma coisa, é só me chamar no botão de dúvidas.":
    "Found it! If you need anything else, just call me with the questions button.",
  "Ouvir a pergunta": "Listen to the question",
  "Ouvir pergunta e resposta": "Listen to question and answer",
  "Falar a resposta": "Say the answer",
  "Falar a pergunta": "Say the question",
  "Falar a dúvida": "Say your question",
  Ditar: "Dictate",
  "a sua tentativa": "your attempt",
  "a sua pergunta": "your question",
  "a sua dúvida": "your question",
  "o campo": "the field",
  recomendada: "recommended",
  neural: "neural",
  interruptor: "switch",
  aba: "tab",
  imagem: "image",
  link: "link",
  ligado: "on",
  desligado: "off",
  selecionada: "selected",
  marcado: "pressed",
  aberto: "expanded",
  fechado: "collapsed",
  desativado: "disabled",
  hoje: "today",
  achou: "found",
  passou: "slipped by",
  Inglês: "English",
  "1,5×": "1.5×",
  "Oi! Eu sou o Parafuso. É com esta voz que eu vou ler o site para você. Bora estudar?":
    "Hi! I'm Parafuso. This is the voice I'll use to read the site to you. Ready to study?",
  "Aqui eu só tiro dúvidas sobre o Pensa Primeiro: como funciona, onde fica cada coisa, acessibilidade… Para outros assuntos, não consigo ajudar. 😉":
    "Here I only answer questions about Pensa Primeiro: how it works, where things are, accessibility… I can't help with other topics. 😉",
  "Isso parece uma dúvida de estudo! Aqui no chat eu só falo do site, mas no Estudar você escreve essa pergunta e eu te ajudo a chegar na resposta com dicas, do seu jeito.":
    "That looks like a study question! In this chat I only talk about the site, but in Study you can write that question and I'll help you get to the answer with hints, your way.",
  "Muita gente perguntando agora. Tenta de novo daqui a pouquinho, ou escolhe uma das sugestões.":
    "Lots of people asking right now. Try again in a little bit, or pick one of the suggestions.",
  "Hmm, essa eu não sei responder. Tenta perguntar de outro jeito, ou escolhe uma das sugestões.":
    "Hmm, I don't know how to answer that. Try asking another way, or pick one of the suggestions.",
  "Não entendi. Pode escrever de outro jeito, sobre o site?":
    "I didn't get that. Could you write it another way, about the site?",
  "Tente resumir em até 600 caracteres.":
    "Try to keep it under 600 characters.",
  "Tente resumir em até 2000 caracteres.":
    "Try to keep it under 2000 characters.",
  "Dúvidas sobre o site (arraste para mover)":
    "Questions about the site (drag to move)",
  "Fechar menu": "Close menu",
  "Abrir menu": "Open menu",
  Menu: "Menu",
  Ajuda: "Help",
  "Dúvidas com o Parafuso": "Questions for Parafuso",
  "Tours do Parafuso": "Parafuso's tours",
  "Tour desta tela": "Tour of this screen",
  "Tour da acessibilidade": "Accessibility tour",
  "Mega tour: tudo do site": "Mega tour: the whole site",
  "Mudar para o tema claro": "Switch to light theme",
  "Mudar para o tema escuro": "Switch to dark theme",
  "Dia ou noite?": "Day or night?",
  "Esse sol vira lua: troca entre o tema claro e o escuro num toque.":
    "This sun turns into a moon: it switches between light and dark theme in one tap.",
  "O menu de tudo": "The menu for everything",
  "Aqui ficam as páginas, o idioma, o tema, a acessibilidade e os meus tours. Quando estiver perdido, começa por aqui.":
    "Here you'll find the pages, language, theme, accessibility and my tours. When you're lost, start here.",
  "Prefere falar em vez de digitar? Ouvir em vez de ler? Aqui tem comandos de voz, leitura em voz alta, letra maior e menos animação.":
    "Rather talk than type? Listen than read? Here you've got voice commands, read-aloud, bigger text and less animation.",
  "Ficou com dúvida?": "Got a question?",
  "Esse botão abre um chat comigo para dúvidas sobre o site. Dá para arrastar ele para onde for melhor pra você.":
    "This button opens a chat with me for questions about the site. You can drag it wherever works best for you.",
  "A regra é uma só: pensa primeiro. Errar faz parte, eu tô aqui pra isso. Quer ver tudo, nos mínimos detalhes? Tem o mega tour.":
    "There's only one rule: think first. Getting it wrong is part of it, I'm here for that. Want to see everything, down to the details? There's the mega tour.",
  "Ver o mega tour": "See the mega tour",
  "O painel de acessibilidade": "The accessibility panel",
  "Vou abrir esse botão e te mostrar cada opção. São várias, então bora com calma.":
    "I'll open this button and show you each option. There are quite a few, so let's take it easy.",
  "Liga e é só falar: o nome de um botão aperta o botão, “estudar” abre a página, “descer” rola. Diga “ajuda” para ver a lista.":
    "Turn it on and just talk: a button's name presses it, “study” opens the page, “scroll down” scrolls. Say “help” to see the list.",
  "Narrar tudo": "Read everything",
  "Eu leio sozinho o que aparece na tela: página nova, resultado da conferência, dicas e os meus balões.":
    "I read out whatever shows up on screen: a new page, check results, hints and my bubbles.",
  "Passou o mouse (ou o Tab) em cima, eu falo o que é: o nome, se é botão ou link e se está ligado ou não.":
    "Hover with the mouse (or Tab) over something and I'll say what it is: its name, whether it's a button or a link and whether it's on or off.",
  "Leio do começo ao fim, destacando cada trecho e rolando a tela junto. O Esc para.":
    "I read from start to finish, highlighting each part and scrolling along. Esc stops it.",
  "Escolha a minha voz": "Pick my voice",
  "As vozes do Pensa Primeiro são neurais e soam como gente. Escolhe uma e aperta “Testar”.":
    "Pensa Primeiro's voices are neural and sound like real people. Pick one and press “Test”.",
  "Rápido ou devagar": "Fast or slow",
  "A velocidade vai de 0,5× até 5×. Quem usa leitor de tela costuma ouvir bem rápido, então pode acelerar sem dó.":
    "Speed goes from 0.5× to 5×. Screen reader users often listen really fast, so feel free to speed it up.",
  "Automático segue o seu aparelho. Ou escolhe o claro ou o escuro de vez.":
    "Automatic follows your device. Or just pick light or dark.",
  "Português ou inglês": "Portuguese or English",
  "O site inteiro troca de idioma, até eu e a minha voz.":
    "The whole site switches language, even me and my voice.",
  "Letra maior": "Bigger text",
  "Três tamanhos de texto. A página toda acompanha.":
    "Three text sizes. The whole page follows along.",
  "Cores mais fortes e links sublinhados, para enxergar melhor.":
    "Stronger colors and underlined links, to see better.",
  "Se o movimento incomoda, isso para as animações do site e dos robôs (eu inclusive, prometo ficar quietinho).":
    "If motion bothers you, this stops the site's and the robots' animations (me included, I promise to keep still).",
  "Eu, explicando as telas": "Me, explaining screens",
  "Na primeira vez em cada tela, eu apareço para explicar. Se não quiser, desliga aqui.":
    "The first time on each screen, I show up to explain. If you don't want that, turn it off here.",
  "Dá para usar o site todo pelo teclado. Aqui estão os atalhos.":
    "You can use the whole site with the keyboard. Here are the shortcuts.",
  "Me chamar de novo": "Call me again",
  "Esqueceu alguma coisa? Daqui você me chama para o tour quando quiser.":
    "Forgot something? From here you can call me for the tour anytime.",
  "Prontinho!": "All done!",
  "Agora você conhece toda a acessibilidade do site. Configura do seu jeito, que eu lembro de tudo.":
    "Now you know all of the site's accessibility. Set it up your way, and I'll remember everything.",
  "Mega tour, bora!": "Mega tour, let's go!",
  "Vou te mostrar tudo: as páginas, o menu, cada opção de acessibilidade e o chat. Pega um café (ou um suco).":
    "I'll show you everything: the pages, the menu, every accessibility option and the chat. Grab a coffee (or a juice).",
  "A pesquisa": "The research",
  "O Sobre conta de onde veio o site: os dados, as entrevistas e quem fez.":
    "About tells where the site came from: the data, the interviews and who made it.",
  "Dentro do menu: as páginas": "Inside the menu: the pages",
  "Todas as páginas, com uma frase sobre cada uma. A que está aberta fica marcada.":
    "All the pages, with a line about each one. The one that's open is marked.",
  "Português ou inglês, num toque.": "Portuguese or English, in one tap.",
  "Claro, escuro ou automático (segue o seu aparelho).":
    "Light, dark or automatic (follows your device).",
  "Os meus tours": "My tours",
  "O tour da tela em que você está, o da acessibilidade e este aqui, o mega. Volte sempre!":
    "The tour of the screen you're on, the accessibility one and this one, the mega. Come back anytime!",
  "E o chefe": "And the boss",
  "Tem segredo escondido nele… Tenta girar o mouse em volta da cabeça dele. Só não conta que fui eu que falei.":
    "There's a secret hidden in him… Try circling the mouse around his head. Just don't tell anyone I told you.",
  "Você viu TUDO!": "You saw EVERYTHING!",
  "Agora você sabe mais do site do que eu. Quase. Bora estudar?":
    "Now you know more about the site than I do. Almost. Ready to study?",
  "Antes de qualquer ajuda, escreva o que você acha. Errar aqui faz parte.":
    "Before any help, write what you think. Getting it wrong here is part of it.",
  "Uma de cada vez, só o suficiente para destravar o próximo passo.":
    "One at a time, just enough to unlock the next step.",
  "A resposta completa fica lacrada até o final. Na maioria das vezes, nem precisa abrir.":
    "The full answer stays sealed until the end. Most of the time, you won't even need to open it.",
  "Separamos o que tínhamos de certeza, o que supúnhamos e o que ainda queríamos descobrir.":
    "We separated what we were sure of, what we assumed and what we still wanted to find out.",
  "Quem estuda pensa antes de receber qualquer ajuda.":
    "The learner thinks before getting any help.",
  "A IA ajuda aos poucos, sem entregar o raciocínio pronto.":
    "The AI helps little by little, without handing over the finished reasoning.",
  "Treina o hábito de verificar, em vez de aceitar a resposta.":
    "Builds the habit of checking, instead of accepting the answer.",
  "Mostra o quanto a pessoa está resolvendo sozinha.":
    "Shows how much the person is solving on their own.",
  "O que é o site e como funciona": "What the site is and how it works",
  "Perguntas com dicas aos poucos": "Questions with hints little by little",
  "Ache o erro na resposta da IA": "Find the mistake in the AI's answer",
  "Seu progresso e conquistas": "Your progress and achievements",
  "A pesquisa por trás do site": "The research behind the site",
  "Perguntas da escola e de programação (HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal e Assembly). Você escreve a tentativa, confere na hora e escolhe o nível de ajuda: fácil, médio ou difícil.":
    "School and programming questions (HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal and Assembly). You write your attempt, check it right away and choose the help level: easy, medium or hard.",
  "Tem uma área de programação no Estudar, com 5 perguntas de cada linguagem: HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal e Assembly.":
    "There's a programming area in Study, with 5 questions for each language: HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal and Assembly.",
  "Escolhe a linguagem aqui: HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal ou Assembly. Cinco perguntas de cada, e a mesma regra: você tenta primeiro.":
    "Pick the language here: HTML, CSS, Python, JavaScript, TypeScript, C, C++, C#, COBOL, Pascal or Assembly. Five questions each, and the same rule: you try first.",
  Linguagem: "Language",
  "Isso mesmo! A sua resposta confere.": "That's it! Your answer checks out.",
  "Está no caminho, mas ainda falta uma parte. Releia a pergunta e complete a resposta.":
    "You're on track, but a part is still missing. Reread the question and complete your answer.",
  "Matéria": "Subject",
};

export default EN;
