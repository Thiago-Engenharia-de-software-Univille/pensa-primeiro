// Parte das preferências de acessibilidade que roda no servidor (layout): a chave do
// armazenamento e um script curtinho que aplica as preferências antes de a página
// aparecer, para o tamanho do texto e o contraste não "piscarem".
export const CHAVE_ACESSIBILIDADE = "pensa-primeiro:acessibilidade";

export const SCRIPT_INICIAL = `try{var p=JSON.parse(localStorage.getItem("${CHAVE_ACESSIBILIDADE}")||"{}"),h=document.documentElement;if(p.texto&&p.texto!=="normal")h.dataset.texto=p.texto;if(p.contraste)h.dataset.contraste="";if(p.calmo)h.dataset.calmo="";if(p.tema==="escuro"||p.tema==="claro")h.dataset.tema=p.tema}catch(e){}`;
