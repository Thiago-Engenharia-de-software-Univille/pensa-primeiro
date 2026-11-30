import { Inter_Tight, Marcellus } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import Acessibilidade from "@/components/Acessibilidade";
import Ajuda from "@/components/Ajuda";
import Apontador from "@/components/Apontador";
import { IdiomaProvider } from "@/components/Idioma";
import MenuPrincipal from "@/components/MenuPrincipal";
import TemaBotao from "@/components/TemaBotao";
import CabecaRobo from "@/components/CabecaRobo";
import ComandosVoz from "@/components/ComandosVoz";
import LeitorDoMouse from "@/components/LeitorDoMouse";
import Menu from "@/components/Menu";
import Narrador from "@/components/Narrador";
import Tour from "@/components/Tour";
import Voltar from "@/components/Voltar";
import { SCRIPT_INICIAL } from "@/lib/acessibilidadeInicio";
import { obterIdioma, tServidor } from "@/lib/i18n/servidor";
import { APRESENTACAO } from "@/lib/links";
import { TOUR_ACESSIBILIDADE, TOUR_GERAL, TOUR_MEGA } from "@/lib/tours";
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

export async function generateMetadata() {
  const t = await tServidor();
  return {
    title: "Pensa Primeiro",
    description: t("A IA que te ajuda a pensar, não a copiar."),
  };
}

export default async function RootLayout({ children }) {
  const idioma = await obterIdioma();
  const t = await tServidor();
  return (
    <html
      lang={idioma === "en" ? "en" : "pt-BR"}
      className={`${serifa.variable} ${grotesca.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* aplica tamanho do texto, contraste e "menos animação" antes de pintar a página */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIAL }} />
      </head>
      <body>
        <IdiomaProvider idioma={idioma}>
          <a href="#conteudo" className="pular">
            {t("Pular para o conteúdo")}
          </a>
          <header className="topo">
            <Link
              href="/"
              className="marca"
              aria-label={t("Pensa Primeiro, início")}
            >
              <CabecaRobo />
              Pensa Primeiro
            </Link>
            <div className="topo-direita">
              <Menu />
              <TemaBotao />
              <Acessibilidade />
              <MenuPrincipal />
            </div>
          </header>
          <main id="conteudo" tabIndex={-1}>
            <Suspense fallback={null}>
              <Voltar />
            </Suspense>
            {children}
          </main>
          <footer className="rodape">
            {t(
              "Trabalho de Interação Humano-Computador, Engenharia de Software, Univille, 2026.",
            )}{" "}
            <a href={APRESENTACAO} target="_blank" rel="noopener">
              {t("Ver a apresentação ↗")}
            </a>
          </footer>
          <ComandosVoz />
          <Narrador />
          <LeitorDoMouse />
          <Tour id="geral" passos={TOUR_GERAL} />
          <Tour id="apontar" passos={[]} automatico={false} />
          <Tour
            id="acessibilidade"
            passos={TOUR_ACESSIBILIDADE}
            automatico={false}
          />
          <Tour id="mega" passos={TOUR_MEGA} automatico={false} />
          <Apontador />
          <Ajuda />
        </IdiomaProvider>
      </body>
    </html>
  );
}
