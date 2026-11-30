"use client";

import { useEffect, useId, useRef, useState } from "react";

// Lista de escolha feita pelo site (no lugar do <select> do navegador). A lista nativa é
// desenhada pelo sistema, fora da página: o "ler ao passar o mouse" não enxerga as opções.
// Esta segue o padrão de listbox: setas, Home/End, Enter/Espaço, Esc e letras para pular.
//
// grupos: [{ titulo, opcoes: [{ valor, rotulo, detalhe? }] }]

export default function Lista({ valor, grupos, aoMudar, rotuloId }) {
  const [aberta, setAberta] = useState(false);
  const base = useId();
  const botaoRef = useRef(null);
  const listaRef = useRef(null);
  const busca = useRef({ texto: "", ate: 0 });

  const opcoes = grupos.flatMap((g) => g.opcoes);
  const atual = opcoes.find((o) => o.valor === valor) ?? opcoes[0];
  const idDe = (o) => `${base}-${opcoes.indexOf(o)}`;

  // ao abrir, o foco vai para a opção escolhida
  useEffect(() => {
    if (!aberta) return;
    listaRef.current?.querySelector("[aria-selected='true']")?.focus();
    const fora = (e) => {
      if (
        !listaRef.current?.contains(e.target) &&
        !botaoRef.current?.contains(e.target)
      )
        setAberta(false);
    };
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberta]);

  function escolher(o) {
    aoMudar(o.valor);
    setAberta(false);
    botaoRef.current?.focus();
  }

  function focar(i) {
    const n = opcoes.length;
    document.getElementById(`${base}-${(i + n) % n}`)?.focus();
  }

  function teclasLista(e) {
    const i = Number(
      document.activeElement?.dataset.indice ?? opcoes.indexOf(atual),
    );
    if (e.key === "ArrowDown") focar(i + 1);
    else if (e.key === "ArrowUp") focar(i - 1);
    else if (e.key === "Home") focar(0);
    else if (e.key === "End") focar(opcoes.length - 1);
    else if (e.key === "Enter" || e.key === " ") escolher(opcoes[i]);
    else if (e.key === "Escape" || e.key === "Tab") {
      setAberta(false);
      if (e.key === "Escape") botaoRef.current?.focus();
      if (e.key === "Tab") return;
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      // letras: pula para a opção que começa com o que foi digitado
      const agora = e.timeStamp;
      busca.current = {
        texto:
          (agora < busca.current.ate ? busca.current.texto : "") +
          e.key.toLowerCase(),
        ate: agora + 700,
      };
      const achada = opcoes.findIndex((o) =>
        o.rotulo.toLowerCase().startsWith(busca.current.texto),
      );
      if (achada >= 0) focar(achada);
    } else return;
    e.preventDefault();
    e.stopPropagation(); // Esc fecha só a lista, não o painel inteiro
  }

  return (
    <div className="lista">
      <button
        ref={botaoRef}
        type="button"
        className="lista-botao"
        aria-haspopup="listbox"
        aria-expanded={aberta}
        aria-controls={`${base}-lista`}
        aria-labelledby={`${rotuloId} ${base}-escolhida`}
        onClick={() => setAberta(!aberta)}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            setAberta(true);
          }
        }}
      >
        <span id={`${base}-escolhida`} className="lista-escolhida">
          {atual?.rotulo}
          {atual?.detalhe && (
            <span className="lista-detalhe"> · {atual.detalhe}</span>
          )}
        </span>
        <svg
          className="lista-seta"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {aberta && (
        <div
          ref={listaRef}
          id={`${base}-lista`}
          className="lista-opcoes"
          role="listbox"
          aria-labelledby={rotuloId}
          onKeyDown={teclasLista}
        >
          {grupos.map((g, gi) => (
            <div key={g.titulo} role="group" aria-labelledby={`${base}-g${gi}`}>
              <div
                id={`${base}-g${gi}`}
                className="lista-grupo"
                role="presentation"
              >
                {g.titulo}
              </div>
              {g.opcoes.map((o) => (
                <div
                  key={o.valor}
                  id={idDe(o)}
                  data-indice={opcoes.indexOf(o)}
                  role="option"
                  tabIndex={-1}
                  aria-selected={o.valor === atual?.valor}
                  aria-label={
                    o.detalhe ? `${o.rotulo}, ${o.detalhe}` : o.rotulo
                  }
                  className="lista-opcao"
                  onClick={() => escolher(o)}
                >
                  <span>{o.rotulo}</span>
                  {o.detalhe && (
                    <span className="lista-detalhe">{o.detalhe}</span>
                  )}
                  {o.valor === atual?.valor && (
                    <svg
                      className="lista-marca"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
