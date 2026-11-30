import { Suspense } from "react";
import Estudo from "./Estudo";
import { tServidor } from "@/lib/i18n/servidor";

export async function generateMetadata() {
  const t = await tServidor();
  return { title: t("Estudar · Pensa Primeiro") };
}

// Estudo lê a etapa do endereço (?p=…&e=…); o Suspense deixa o resto da página pronto antes.
export default function PaginaEstudar() {
  return (
    <Suspense fallback={null}>
      <Estudo />
    </Suspense>
  );
}
