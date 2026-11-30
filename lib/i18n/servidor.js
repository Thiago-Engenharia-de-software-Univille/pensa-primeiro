import "server-only";
import { cookies, headers } from "next/headers";
import { COOKIE_IDIOMA, traduzir } from "./index";

/** Idioma pedido: o escolhido no site (cookie) ou, na primeira visita, o do navegador. */
export async function obterIdioma() {
  const escolhido = (await cookies()).get(COOKIE_IDIOMA)?.value;
  if (escolhido === "pt" || escolhido === "en") return escolhido;
  const navegador = (await headers()).get("accept-language") ?? "";
  return /^en\b/i.test(navegador.trim()) ? "en" : "pt";
}

export async function tServidor() {
  const idioma = await obterIdioma();
  const t = (texto, vars) => traduzir(idioma, texto, vars);
  t.idioma = idioma; // (no servidor não é hook: pode marcar o idioma na função)
  return t;
}
