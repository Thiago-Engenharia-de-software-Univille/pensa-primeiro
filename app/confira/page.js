import { Suspense } from "react";
import Confira from "./Confira";
import { tServidor } from "@/lib/i18n/servidor";

export async function generateMetadata() {
  const t = await tServidor();
  return { title: t("Confira a IA · Pensa Primeiro") };
}

// Confira lê a rodada do endereço (?r=…); o Suspense deixa o resto da página pronto antes.
export default function PaginaConfira() {
  return (
    <Suspense fallback={null}>
      <Confira />
    </Suspense>
  );
}
