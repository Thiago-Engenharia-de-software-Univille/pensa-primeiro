"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  formatarRitmo,
  lerPreferencias,
  mudarPreferencia,
  RITMO_MAX,
  RITMO_MIN,
  usePreferencias,
} from "@/lib/acessibilidade";
import {
  calar,
  falar,
  lerPagina,
  ouvir,
  quemOuve,
  textoParaLer,
  vozParaVelocidade,
} from "@/lib/voz";
import { t as tr } from "@/lib/i18n";
import { useT } from "./Idioma";

// Comandos de voz do site inteiro. Ligados no painel de acessibilidade.
// A ideia é não precisar decorar nada: fale o texto de qualquer botão ou link que ele é
// apertado ("conferir minha resposta", "abrir dica 1", "próximo"). Além disso, há uns
// comandos fixos (ler, rolar, escrever, voltar...). A lista está em COMANDOS.
// Os comandos fixos valem em português e em inglês (o reconhecimento segue o idioma do site).

export const COMANDOS = [
  ["“Estudar”, “Painel”, “Início”…", "vai para a página"],
  ["O texto de um botão", "aperta o botão (ex.: “conferir minha resposta”)"],
  ["“Escrever …”", "escreve no campo de texto"],
  ["“Apagar tudo”", "limpa o campo de texto"],
  ["“Ler a pergunta” / “Ler a página”", "lê em voz alta"],
  ["“Parar”", "para a leitura"],
  ["“Mais rápido” / “Mais devagar”", "muda a velocidade da fala"],
  ["“Descer” / “Subir”", "rola a página"],
  ["“Opção 2”", "escolhe a alternativa no Confira a IA"],
  ["“Voltar”", "volta uma etapa"],
  ["“Tour”", "o Parafuso explica o site de novo"],
  ["“Desligar voz”", "desliga os comandos"],
];

const PAGINAS = [
  [
    /^(inicio|home|pagina inicial|comeco|principal|home page|start)$/,
    "/",
    "Início",
  ],
  [/^(estudar|estudo|estudos|study)$/, "/estudar", "Estudar"],
  [
    /^(confira|confira a ia|conferir a ia|check the ai|check ai)$/,
    "/confira",
    "Confira a IA",
  ],
  [
    /^(painel|meu painel|progresso|meu progresso|dashboard|my dashboard|progress)$/,
    "/painel",
    "Painel",
  ],
  [/^(sobre|a pesquisa|pesquisa|about|research)$/, "/sobre", "Sobre"],
];

const NUMEROS = {
  1: 1,
  um: 1,
  uma: 1,
  primeira: 1,
  one: 1,
  first: 1,
  2: 2,
  dois: 2,
  duas: 2,
  segunda: 2,
  two: 2,
  second: 2,
  3: 3,
  tres: 3,
  terceira: 3,
  three: 3,
  third: 3,
  4: 4,
  quatro: 4,
  quarta: 4,
  four: 4,
  fourth: 4,
};

const normalizar = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const PREFIXOS =
  /^(clicar|clica|clique|clicar em|aperta|apertar|aperte|abrir|abre|abra|ir|vai|va|ir para|vai para|mostrar|mostra|botao|selecionar|seleciona|escolher|escolhe|em|no|na|pro|pra|para|o|a|os|as|de|click|click on|press|tap|open|go|go to|to|show|button|select|choose|pick|the|on)\s+/;

function tirarPrefixos(t) {
  let antes;
  do {
    antes = t;
    t = t.replace(PREFIXOS, "");
  } while (t !== antes && t);
  return t;
}

const visivel = (el) =>
  el.getClientRects().length > 0 &&
  getComputedStyle(el).visibility !== "hidden";

function nomeDe(el) {
  return normalizar(el.getAttribute("aria-label") || el.textContent || "");
}

// o elemento cujo texto mais parece com o que a pessoa falou
function acharControle(
  falado,
  raiz = document.querySelector("[aria-modal='true']") ?? document,
) {
  const controles = [
    ...raiz.querySelectorAll(
      "button, a[href], [role='button'], [role='radio'], [role='switch'], summary",
    ),
  ].filter((el) => visivel(el) && !el.closest(".voz-status"));
  let melhor = null;
  let nota = 0;
  const palavras = falado.split(" ");
  for (const el of controles) {
    const nome = nomeDe(el);
    if (!nome) continue;
    let n = 0;
    if (nome === falado) n = 100;
    else if (
      falado.length >= 4 &&
      (nome.startsWith(falado) || falado.startsWith(nome))
    )
      n = 80;
    else if (falado.length >= 4 && nome.includes(falado)) n = 65;
    else {
      const doNome = new Set(nome.split(" "));
      const iguais = palavras.filter(
        (p) => p.length > 2 && doNome.has(p),
      ).length;
      n = palavras.length
        ? (iguais / Math.max(palavras.length, doNome.size)) * 70
        : 0;
    }
    if (n > nota) {
      nota = n;
      melhor = el;
    }
  }
  return nota >= 45 ? { el: melhor, nota } : null;
}

function campoDeTexto() {
  const ativo = document.activeElement;
  if (ativo?.matches?.("textarea, input[type='text']") && !ativo.readOnly)
    return ativo;
  return (
    [...document.querySelectorAll("textarea:not([readonly])")].find(visivel) ??
    null
  );
}

// muda o valor de um campo controlado pelo React (precisa do "setter" nativo + evento input)
function escreverNoCampo(campo, valor) {
  const proto =
    campo instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value").set.call(campo, valor);
  campo.dispatchEvent(new Event("input", { bubbles: true }));
}

function executar(frase, router) {
  const t = normalizar(frase);
  if (!t) return null;

  if (
    /^(ajuda|comandos|o que (eu )?(posso|da para) (dizer|falar)|help|commands|what can i say)/.test(
      t,
    )
  ) {
    window.dispatchEvent(
      new CustomEvent("pensa:acessibilidade", { detail: { abrir: true } }),
    );
    return tr("Abri a lista de comandos.");
  }
  if (
    /(desliga|desligar|parar de ouvir|para de ouvir|turn off|stop listening|disable).*(voz|microfone|comando|voice|microphone|command)/.test(
      t,
    )
  ) {
    mudarPreferencia("voz", false);
    return tr("Comandos de voz desligados.");
  }
  if (
    /^(parar|pare|para|chega|silencio|cala a boca|cala|stop|quiet|silence|be quiet)$/.test(
      t,
    )
  ) {
    calar();
    return tr("Parei.");
  }
  if (
    /^((ler|leia|le|lei)( a| o| esta| essa)? (pergunta|enunciado)|read( the)? question)/.test(
      t,
    )
  ) {
    const h1 = document.querySelector("main h1");
    falar(textoParaLer(h1));
    return tr("Lendo a pergunta.");
  }
  if (/^((ler|leia|le|lei)( as| a)? dicas?|read( the)? hints?)/.test(t)) {
    const dicas = document.querySelector("[data-ler='dicas']");
    const texto = textoParaLer(dicas);
    if (!texto) return tr("Nenhuma dica aberta ainda.");
    falar(texto);
    return tr("Lendo as dicas.");
  }
  if (
    /^((ler|leia|le|lei)( a| esta| essa| toda a)? (pagina|tela|tudo)|read( the| this)?( whole)? (page|screen)|read everything)/.test(
      t,
    )
  ) {
    lerPagina();
    return tr("Lendo a página. Diga “parar” para parar.");
  }
  const ritmo = t.match(
    /^(fala |fale |ler |leia |speak |read |talk )?(mais )?(rapido|devagar|lento|faster|slower)$/,
  );
  if (ritmo) {
    const atual = Number(lerPreferencias().ritmo) || 1;
    const maisRapido = ritmo[3] === "rapido" || ritmo[3] === "faster";
    const novo = Math.min(
      Math.max(atual + (maisRapido ? 0.25 : -0.25), RITMO_MIN),
      RITMO_MAX,
    );
    mudarPreferencia("ritmo", novo);
    vozParaVelocidade(novo);
    return tr("Velocidade {v} vezes.", {
      v: formatarRitmo(novo).replace("×", ""),
    });
  }
  if (
    /^(descer|desce|rolar para baixo|rola para baixo|para baixo|baixo|scroll down|down)$/.test(
      t,
    )
  ) {
    window.scrollBy({ top: window.innerHeight * 0.6, behavior: "smooth" });
    return tr("Descendo.");
  }
  if (
    /^(subir|sobe|rolar para cima|rola para cima|para cima|cima|scroll up|up)$/.test(
      t,
    )
  ) {
    window.scrollBy({ top: -window.innerHeight * 0.6, behavior: "smooth" });
    return tr("Subindo.");
  }
  if (
    /^(tour|introducao|tutorial|me explica|explica o site|parafuso|explain the site|walkthrough|screw)/.test(
      t,
    )
  ) {
    const pagina =
      document.querySelector("[data-tour-pagina]")?.dataset.tourPagina ??
      "geral";
    window.dispatchEvent(
      new CustomEvent("pensa:tour", { detail: { id: pagina } }),
    );
    return tr("Chamei o Parafuso.");
  }
  const escrever = frase
    .trim()
    .match(
      /^(escrever|escreva|escreve|digitar|digite|digita|write|type)\s+(.+)$/i,
    );
  if (escrever) {
    const campo = campoDeTexto();
    if (!campo) return tr("Não achei um campo para escrever aqui.");
    const atual = campo.value;
    const novo = escrever[2].trim();
    const junto = !atual.trim()
      ? novo[0].toUpperCase() + novo.slice(1)
      : `${atual.replace(/\s+$/, "")} ${novo}`;
    escreverNoCampo(campo, junto);
    campo.focus();
    return tr("Escrevi: “{texto}”.", { texto: novo });
  }
  if (
    /^((apagar|apaga|limpar|limpa) (tudo|o texto|o campo|campo)|clear( all| the text| the field)?|delete all|erase all)$/.test(
      t,
    )
  ) {
    const campo = campoDeTexto();
    if (!campo) return tr("Não achei um campo de texto aqui.");
    escreverNoCampo(campo, "");
    campo.focus();
    return tr("Apaguei o texto.");
  }
  const numero = t.match(
    /^(?:opcao|alternativa|numero|resposta|option|number|answer|sentence)?\s*(\S+)$/,
  );
  if (numero && NUMEROS[numero[1]] && document.querySelector("[data-opcao]")) {
    const opcoes = [...document.querySelectorAll("[data-opcao]")].filter(
      visivel,
    );
    const alvo = opcoes[NUMEROS[numero[1]] - 1];
    if (alvo && !alvo.disabled) {
      alvo.click();
      return tr("Escolhi a opção {n}.", { n: NUMEROS[numero[1]] });
    }
  }
  if (/^(voltar|volta|volte|back|go back)$/.test(t)) {
    const botao = document.querySelector(".voltar");
    if (botao) botao.click();
    else router.back();
    return tr("Voltando.");
  }

  const pedido = tirarPrefixos(t);
  const achado = acharControle(pedido);
  if (
    achado?.nota === 100 ||
    (achado && !PAGINAS.some(([re]) => re.test(pedido)))
  ) {
    const { el } = achado;
    const bruto = (
      el.getAttribute("aria-label") ||
      el.innerText ||
      el.textContent
    )
      .replace(/\s+/g, " ")
      .trim();
    const nome = bruto.length > 60 ? `${bruto.slice(0, 57)}…` : bruto;
    if (el.disabled || el.getAttribute("aria-disabled") === "true") {
      const motivo = el.dataset.tip ? ` ${el.dataset.tip}` : "";
      return tr("“{nome}” ainda está desativado.", { nome }) + motivo;
    }
    el.focus({ preventScroll: true });
    el.click();
    return tr("Apertei “{nome}”.", { nome });
  }
  for (const [re, rota, nome] of PAGINAS) {
    if (re.test(pedido)) {
      router.push(rota);
      return tr("Abrindo {nome}.", { nome: tr(nome) });
    }
  }
  // o tour está aberto e o botão existe na página, atrás dele
  if (
    document.querySelector("[aria-modal='true']") &&
    acharControle(pedido, document)
  )
    return tr(
      "O Parafuso está explicando. Diga “próximo” ou “pular tour” primeiro.",
    );
  return tr("Não entendi “{frase}”. Diga “ajuda” para ver os comandos.", {
    frase,
  });
}

export default function ComandosVoz() {
  const t = useT();
  const { voz } = usePreferencias();
  const router = useRouter();
  const [estado, setEstado] = useState({
    ouvindo: false,
    parcial: "",
    ouvi: "",
    resposta: "",
  });
  const routerRef = useRef(router);

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    if (!voz) return;
    let ligado = true;
    let parar = () => {};
    let espera;

    const comecar = () => {
      if (!ligado || quemOuve()) return; // o ditado de um campo está usando o microfone
      parar = ouvir({
        dono: "comandos",
        continuo: true,
        aoParcial: (p) => setEstado((e) => ({ ...e, parcial: p })),
        aoTexto: (texto) => {
          const resposta = executar(texto, routerRef.current);
          if (resposta)
            setEstado((e) => ({ ...e, parcial: "", ouvi: texto, resposta }));
        },
        aoErro: (erro) => {
          if (erro === "not-allowed" || erro === "service-not-allowed") {
            ligado = false;
            mudarPreferencia("voz", false);
            window.dispatchEvent(
              new CustomEvent("pensa:aviso-voz", {
                detail: tr(
                  "O navegador bloqueou o microfone. Libere o microfone no cadeado da barra de endereço.",
                ),
              }),
            );
          }
        },
        aoFim: () => setEstado((e) => ({ ...e, ouvindo: false })),
      });
      setEstado((e) => ({ ...e, ouvindo: true }));
    };

    // o Chrome encerra o reconhecimento depois de um silêncio: recomeça sozinho
    const livre = (e) => {
      if (!ligado) return;
      clearTimeout(espera);
      espera = setTimeout(comecar, e.detail?.dono === "comandos" ? 250 : 600);
    };
    window.addEventListener("pensa:voz-livre", livre);
    espera = setTimeout(comecar, 0);
    return () => {
      ligado = false;
      clearTimeout(espera);
      window.removeEventListener("pensa:voz-livre", livre);
      if (quemOuve() === "comandos") parar();
      setEstado({ ouvindo: false, parcial: "", ouvi: "", resposta: "" });
    };
  }, [voz]);

  if (!voz) return null;
  return (
    <div className="voz-status">
      <span
        className={`voz-ponto ${estado.ouvindo ? "ouvindo" : ""}`}
        aria-hidden="true"
      />
      <div className="voz-textos" role="status">
        <span className="voz-titulo" data-nao-narrar>
          {estado.ouvindo ? t("Ouvindo…") : t("Microfone pausado")}
          <span className="voz-dica"> {t("diga “ajuda”")}</span>
        </span>
        {estado.parcial ? (
          <span className="voz-ouvi" data-nao-narrar>
            “{estado.parcial}”
          </span>
        ) : (
          estado.resposta && (
            <>
              <span className="voz-ouvi" data-nao-narrar>
                “{estado.ouvi}”
              </span>
              <span className="voz-resposta">{estado.resposta}</span>
            </>
          )
        )}
      </div>
      <button
        type="button"
        className="voz-desligar"
        onClick={() => mudarPreferencia("voz", false)}
      >
        {t("Desligar")}
      </button>
    </div>
  );
}
