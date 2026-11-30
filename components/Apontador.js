"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { DESTINOS } from "@/lib/ajuda";
import { t } from "@/lib/i18n";

// Leva a pessoa até uma parte do site e aponta para ela com o balão do Parafuso.
// Pedido pelo chat de ajuda: window.dispatchEvent(new CustomEvent("pensa:levar",
//   { detail: { destino: "conquistas", acao: "abrir" | "mostrar" } }))
// - abrir: vai para a página (se precisar) e destaca a parte;
// - mostrar: na mesma página, destaca; em outra, aponta o caminho no menu e oferece levar.

const visivel = (sel) => {
  const el = sel && document.querySelector(sel);
  return el && el.getClientRects().length ? el : null;
};

function balao(passos) {
  window.dispatchEvent(
    new CustomEvent("pensa:tour", { detail: { id: "apontar", passos } }),
  );
}

// espera a parte aparecer (a página nova pode estar carregando) e aponta
function apontar(d) {
  let tentativas = 0;
  const tentar = () => {
    if (visivel(d.alvo)) {
      balao([
        {
          alvo: d.alvo,
          titulo: t("Tá aqui: {nome}", { nome: t(d.nome) }),
          texto:
            "Achei! Se precisar de mais alguma coisa, é só me chamar no botão de dúvidas.",
          botao: "Valeu!",
        },
      ]);
    } else if (tentativas++ < 30) setTimeout(tentar, 100);
    else if (d.semAlvo)
      balao([{ titulo: t(d.nome), texto: d.semAlvo, botao: "Entendi" }]);
  };
  tentar();
}

// a página onde a parte fica, com o link do menu (para mostrar o caminho)
const paginaDe = (d) =>
  Object.values(DESTINOS).find((p) => p.rota === d.rota && p.menu);

export default function Apontador() {
  const router = useRouter();
  const caminho = usePathname();
  const pendente = useRef(null);
  const caminhoRef = useRef(caminho);

  useEffect(() => {
    caminhoRef.current = caminho;
    const p = pendente.current;
    if (p && p.rota === caminho) {
      pendente.current = null;
      if (p.apontar) apontar(p.destino);
    }
  }, [caminho]);

  useEffect(() => {
    const levarAte = (d) => {
      // página inteira: basta chegar lá; parte de uma página: chega e aponta
      const parteDaPagina = d.alvo !== "main h1";
      if (caminhoRef.current === d.rota) {
        // mesma página, mas a parte pode não estar na tela (ex.: dentro de uma pergunta do
        // Estudar, a lista fica em /estudar sem "?p="): volta para a página e aponta
        if (parteDaPagina && !visivel(d.alvo) && location.search)
          router.push(d.rota);
        if (parteDaPagina) apontar(d);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      pendente.current = { rota: d.rota, destino: d, apontar: parteDaPagina };
      router.push(d.rota);
    };

    const pedido = (e) => {
      const { destino, acao } = e.detail ?? {};
      if (destino === "tour") {
        const pagina =
          document.querySelector("[data-tour-pagina]")?.dataset.tourPagina ??
          "geral";
        window.dispatchEvent(
          new CustomEvent("pensa:tour", { detail: { id: pagina } }),
        );
        return;
      }
      const d = DESTINOS[destino];
      if (!d) return;

      // fica no topo de todas as páginas (botão Acessibilidade)
      if (!d.rota) {
        if (acao === "abrir")
          window.dispatchEvent(
            new CustomEvent("pensa:acessibilidade", {
              detail: { abrir: true },
            }),
          );
        else apontar(d);
        return;
      }
      if (acao === "abrir" || caminhoRef.current === d.rota) return levarAte(d);

      // mostrar o caminho: aponta o item do menu e oferece levar
      const pagina = paginaDe(d);
      const mesmaPagina = pagina?.nome === d.nome;
      if (pagina?.menu && visivel(pagina.menu)) {
        balao([
          {
            alvo: pagina.menu,
            titulo: mesmaPagina
              ? t("{nome} fica aqui no menu", { nome: t(d.nome) })
              : t("{nome} fica no {pagina}", {
                  nome: t(d.nome),
                  pagina: t(pagina.nome),
                }),
            texto: mesmaPagina
              ? "É só clicar ali. Quer que eu te leve?"
              : t(
                  "Primeiro abre o {pagina} aqui no menu. Quer que eu te leve e mostre?",
                  { pagina: t(pagina.nome) },
                ),
            acoes: [
              { rotulo: "Me leva lá", aoClicar: () => levarAte(d) },
              { rotulo: "Valeu, deixa" },
            ],
          },
        ]);
      } else levarAte(d);
    };
    window.addEventListener("pensa:levar", pedido);
    return () => window.removeEventListener("pensa:levar", pedido);
  }, [router]);

  return null;
}
