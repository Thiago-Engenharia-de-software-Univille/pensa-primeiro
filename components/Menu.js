"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "./Idioma";

export const ITENS = [
  ["/estudar", "Estudar", "estudar"],
  ["/confira", "Confira a IA", "confira"],
  ["/painel", "Painel", "painel"],
  ["/sobre", "Sobre", "sobre"],
];

// Menu principal: marca a página atual (aria-current) para o leitor de tela e para a vista.
export default function Menu() {
  const caminho = usePathname();
  const t = useT();
  return (
    <nav className="menu" aria-label={t("Principal")}>
      {ITENS.map(([href, nome, tour]) => (
        <Link
          key={href}
          href={href}
          data-tour={tour}
          aria-current={
            caminho === href || caminho.startsWith(`${href}/`)
              ? "page"
              : undefined
          }
        >
          {t(nome)}
        </Link>
      ))}
    </nav>
  );
}
