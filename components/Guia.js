// O Parafuso: o robozinho de manutenção (o mesmo desenho do conserto e da dança),
// agora também guia do tour. As formas são idênticas às do MiniRobo em Robo.js.
export default function Guia({
  className = "",
  tamanho = 84,
  humor = "falando",
}) {
  return (
    <svg
      className={`guia guia-${humor} ${className}`}
      width={tamanho}
      height={Math.round((tamanho * 90) / 124)}
      viewBox="250 348 124 90"
      aria-hidden="true"
    >
      <g className="guia-corpo">
        <circle className="g-peca" cx="318" cy="424" r="9" />
        <circle className="g-peca" cx="352" cy="424" r="9" />
        <rect
          className="g-peca"
          x="304"
          y="380"
          width="62"
          height="40"
          rx="10"
        />
        <rect x="318" y="390" width="34" height="18" rx="5" fill="#1e1e1e" />
        <circle className="g-olho" cx="335" cy="399" r="4" />
        <line className="g-traco" x1="335" y1="380" x2="335" y2="366" />
        <circle className="g-luz" cx="335" cy="362" r="6" />
        <g className="guia-chave">
          <path className="g-traco" d="M304 398 L276 386" />
          <path
            className="g-peca"
            d="M262 376 a9 9 0 1 0 12 12 l6 -6 a9 9 0 1 0 -12 -12 Z"
            transform="rotate(-20 270 382)"
          />
        </g>
      </g>
    </svg>
  );
}
