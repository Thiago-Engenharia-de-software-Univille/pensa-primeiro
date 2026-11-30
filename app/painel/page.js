import Painel from "./Painel";
import { tServidor } from "@/lib/i18n/servidor";

export async function generateMetadata() {
  const t = await tServidor();
  return { title: t("Painel · Pensa Primeiro") };
}

export default function PaginaPainel() {
  return <Painel />;
}
