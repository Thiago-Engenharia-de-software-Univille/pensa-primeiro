import { Inter_Tight, Marcellus } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import Acessibilidade from "@/components/Acessibilidade";
import Ajuda from "@/components/Ajuda";
import Apontador from "@/components/Apontador";
import CabecaRobo from "@/components/CabecaRobo";
import ComandosVoz from "@/components/ComandosVoz";
import LeitorDoMouse from "@/components/LeitorDoMouse";
import Menu from "@/components/Menu";
import Narrador from "@/components/Narrador";
import Tour from "@/components/Tour";
import Voltar from "@/components/Voltar";
import { SCRIPT_INICIAL } from "@/lib/acessibilidadeInicio";
import { APRESENTACAO } from "@/lib/links";
import { TOUR_GERAL } from "@/lib/tours";
import "./globals.css";

const serifa = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--serifa",
});

const grotesca = Inter_Tight({
  subsets: ["latin"],
  variable: "--grotesca",
});

export const metadata = {
  title: "Pensa Primeiro",
  description: "A IA que te ajuda a pensar, não a copiar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${serifa.variable} ${grotesca.variable}`} suppressHydrationWarning>
      <head>
        {/* aplica tamanho do texto, contraste e "menos animação" antes de pintar a página */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIAL }} />
      </head>
      <body>
        <a href="#conteudo" className="pular">
          Pular para o conteúdo
        </a>
        <header className="topo">
          <Link href="/" className="marca" aria-label="Pensa Primeiro, início">
            <CabecaRobo />
            Pensa Primeiro
          </Link>
          <div className="topo-direita">
            <Menu />
            <Acessibilidade />
          </div>
        </header>
        <main id="conteudo" tabIndex={-1}>
          <Suspense fallback={null}>
            <Voltar />
          </Suspense>
          {children}
        </main>
        <footer className="rodape">
          Trabalho de Interação Humano-Computador, Engenharia de Software, Univille, 2026.{" "}
          <a href={APRESENTACAO} target="_blank" rel="noopener">
            Ver a apresentação ↗
          </a>
        </footer>
        <ComandosVoz />
        <Narrador />
        <LeitorDoMouse />
        <Tour id="geral" passos={TOUR_GERAL} />
        <Tour id="apontar" passos={[]} automatico={false} />
        <Apontador />
        <Ajuda />
      </body>
    </html>
  );
}
