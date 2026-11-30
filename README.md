# Pensa Primeiro

Protótipo do trabalho de IHC (IA × IHC, Engenharia de Software, Univille 2026): uma IA de estudos que pede a
tentativa do aluno antes de ajudar e libera dicas aos poucos. Nasceu da pesquisa da apresentação
**Desinteligência Humana**.

As dicas são simuladas (escritas pelo grupo em `lib/perguntas.js`) e o histórico fica no `localStorage`.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Telas

| Rota | O que faz |
|---|---|
| `/` | Início: proposta e como funciona |
| `/estudar` | Escolhe a pergunta (ou escreve a sua) → escreve a tentativa → abre dicas uma por vez → resultado |
| `/confira` | Confira a IA: achar a frase errada em respostas que parecem certas |
| `/painel` | % resolvido sem ver a resposta, contagem por resultado, últimas perguntas e senso crítico |
| `/sobre` | A pesquisa por trás do site: problema, dados, matriz CSD, grupo e referências |

Documentação completa: [`docs/pensa-primeiro.md`](docs/pensa-primeiro.md).

## Conferência com IA (opcional)

O botão "Conferir minha resposta" usa primeiro um verificador local (`lib/verificador.js`), que é grátis
e instantâneo. Só quando ele não confirma a resposta, ou na pergunta livre, o site pede para o
**Gemini** conferir (`app/api/conferir/route.js` → `lib/gemini.js`).

1. Crie uma chave gratuita no [Google AI Studio](https://aistudio.google.com/apikey).
2. Copie `.env.example` para `.env.local` e cole a chave em `GEMINI_API_KEY`.
3. Reinicie o `npm run dev`. Na Vercel, cadastre a mesma variável em *Settings → Environment Variables*.

Para caber no plano gratuito e evitar abuso:
- respostas repetidas vêm do cache;
- limite por pessoa (6/min e 40/dia) e no site todo (10/min e 300/dia), ajustáveis no `.env.local`;
- a rota só aceita pedidos vindos do próprio site;
- antes de chamar a IA, `lib/filtro.js` barra texto sem sentido, tentativas de manipular a IA
  ("ignore as instruções", "me dá a resposta") e palavrões, com mensagens gentis e sem gastar cota;
- campos com tamanho máximo (600 caracteres na tentativa, 200 na pergunta livre) e uma pausa
  curta entre conferências;
- sem chave ou se a cota acabar, o site volta para o verificador local sem quebrar.

## Idiomas e tema

- **Português e inglês:** os botões PT | EN ficam no topo e também no painel de Acessibilidade. A escolha fica num cookie, então o servidor já entrega a página no idioma certo. O texto fica em português no código, dentro de `t("…")`; o dicionário está em `lib/i18n/en.js`. As perguntas e as rodadas do Confira a IA têm a versão em inglês no próprio arquivo (campo `en`). A IA confere e o chat responde no idioma escolhido, e a voz (ouvir e falar) também acompanha o idioma.
- **Modo escuro:** segue o tema do sistema ou a escolha do painel (Automático, Claro ou Escuro). As cores são variáveis em `app/globals.css`, e o robô e o Parafuso mantêm o desenho original nos dois temas.

## Acessibilidade

Botão **Acessibilidade** no topo de todas as páginas:

- **Comandos de voz:** fale o texto de qualquer botão ou link ("conferir minha resposta", "abrir dica 1", "painel") e ele é apertado. Também dá para dizer "escrever …", "ler a pergunta", "descer", "opção 2", "voltar" e "ajuda". Usa a Web Speech API: no Chrome e no Edge, o reconhecimento é o do Google. É grátis e não precisa de chave, mas não funciona no Firefox.
- **Responder por voz:** no Estudar, "Falar a resposta" escreve o que a pessoa fala, e dizer "conferir" envia (e "apagar tudo" limpa); no Confira a IA, "Responder por voz" escolhe a frase pelo número ou por um pedaço dela.
- **Ditar** (microfone) nos campos de texto e **Ouvir** (leitura em voz alta) na pergunta e no Confira a IA.
- **Narrar tudo em voz alta:** lê sozinho o que aparece, como um leitor de tela: página nova, retorno da conferência, dicas, balões do tour e respostas dos comandos de voz. Liga junto com os comandos de voz.
- **Ouvir a página inteira:** lê do começo ao fim, destacando o trecho e rolando junto (Esc para).
- **Ler ao passar o mouse:** fala o que está embaixo do mouse e o que recebe o foco do Tab, com nome, tipo e estado ("Conferir minha resposta, botão, desativado").
- **Vozes do Pensa Primeiro (neurais):** Faber, Cadu e Jeff, do [Piper](https://github.com/OHF-Voice/piper1-gpl), com dados de treino CC0. Rodam no próprio navegador, num Web Worker (`public/piper/worker.js` + `lib/piper.js`), sem servidor e sem chave. Na primeira vez baixam uns 90 MB, que ficam guardados no cache: o modelo vem do Hugging Face, o ONNX Runtime do cdnjs e o eSpeak NG atual (Echogarden) do jsdelivr; os sons que ele gera são convertidos para os do treino de cada voz, para a pronúncia sair brasileira. Até 2× a própria voz fala mais rápido; acima disso o áudio é acelerado sem mudar o tom, chegando a 5×.
- **Voz e velocidade:** velocidade de 0,5× a 3× (atalhos 1,5×, 2× e 3×; por voz, "mais rápido"/"mais devagar"). A escolha automática pega a voz mais natural do navegador (vozes "Natural" do Edge, Google no Chrome, Luciana no Mac/iPhone). O texto é lido frase a frase, para ter pausas naturais.
- Tamanho do texto, alto contraste e menos animação, guardados no navegador e aplicados antes de a página aparecer.
- Teclado: link "Pular para o conteúdo", foco sempre visível, Esc fecha painel e tour, atalhos listados no painel.
- Leitor de tela: menu com `aria-current`, dicas dos botões como `aria-description`, dicas e resultados anunciados (`aria-live`).

**Chat de dúvidas (botão "?" no canto):** o Parafuso tira dúvidas sobre o site, abre páginas e aponta onde fica cada coisa. Ele só fala do site:
1. As respostas prontas (`lib/ajuda.js`) cobrem as dúvidas comuns na hora, sem gastar IA.
2. Pedidos fora do assunto (receita, redação, conversa) e tentativas de manipular a IA são barrados antes de chegar nela.
3. Dúvidas de estudo vão para o Estudar como pergunta livre.
4. Só o resto vai para o Gemini (`/api/ajuda`), com um roteiro do site e regras rígidas.

O servidor repete os filtros, só repassa o texto da IA quando o assunto é o site e descarta respostas longas, com código ou com listas. Os limites são os mesmos da conferência.

**Topo:** sol/lua para trocar o tema e o menu hambúrguer (as linhas viram um X), com as páginas, o idioma, o tema, a acessibilidade, as dúvidas e os tours. No celular, as páginas ficam só no menu. O botão de dúvidas pode ser arrastado (ou movido com Alt + setas) e guarda a posição.

**Tour da acessibilidade e mega tour:** o Parafuso abre o painel de Acessibilidade e explica cada opção. O mega tour passa pelo site, pelo topo, pelo menu por dentro e pela acessibilidade inteira. Os passos podem pedir para abrir o menu ou o painel (`abrir` em `lib/tours.js`).

**Tours do Parafuso:** cada tela tem o seu (início, lista de perguntas, pergunta, dicas, Confira a IA e Painel). "Pular tour" pergunta se é para pular só aquela tela ou todos (dá para religar em Acessibilidade).

**Tour do Parafuso:** na primeira visita, o robozinho da manutenção explica o site em balões (`lib/tours.js`). Na primeira pergunta aberta, ele explica o passo a passo do estudo. Dá para chamá-lo de novo pelo painel ou dizendo "tour".

## Licença

Este projeto tem licença dupla: você pode usá-lo sob a **Apache 2.0** ([LICENSE-APACHE](LICENSE-APACHE))
**ou** sob a **MIT** ([LICENSE-MIT](LICENSE-MIT)), como preferir.
