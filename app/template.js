// O template monta de novo a cada troca de página (o layout não): a classe faz o
// conteúdo novo entrar com um fade curto, para ficar claro que a página mudou.
export default function Template({ children }) {
  return <div className="troca-pagina">{children}</div>;
}
