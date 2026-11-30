// Idiomas do site: português (padrão) e inglês.
// O texto fica escrito em português no código, dentro de t("…"); o dicionário
// (lib/i18n/en.js) dá a versão em inglês. O que não estiver no dicionário aparece em
// português, então nada some se faltar uma tradução.
//
// Onde usar:
// - componentes do navegador: const t = useT()  (components/Idioma.js), para trocar na hora;
// - páginas do servidor: const t = await tServidor()  (lib/i18n/servidor.js);
// - código fora do React (voz, tour, narrador): t() daqui, que lê o idioma do <html lang>.
import EN from "./en";

export const IDIOMAS = { pt: "Português", en: "English" };
export const COOKIE_IDIOMA = "idioma";
export const localeDe = (idioma) => (idioma === "en" ? "en-US" : "pt-BR");

export function traduzir(idioma, texto, vars) {
  let s = idioma === "en" ? (EN[texto] ?? texto) : texto;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? "").toString());
  return s;
}

/** Idioma atual no navegador (lido do <html lang>). */
export const idiomaAtual = () =>
  typeof document !== "undefined" &&
  document.documentElement.lang?.startsWith("en")
    ? "en"
    : "pt";

/** Para código fora do React. */
export const t = (texto, vars) => traduzir(idiomaAtual(), texto, vars);

/** Escolhe entre duas versões de um conteúdo maior (objeto { pt, en } ou campo .en). */
export const escolher = (idioma, pt, en) =>
  idioma === "en" && en != null ? en : pt;
