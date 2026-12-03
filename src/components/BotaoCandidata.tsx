import { Botao } from "./Botao";
import { chamadaCandidata } from "../data/inscricoes";

/** Ação principal para candidatas. Texto e destino mudam conforme o status em `src/data/inscricoes.ts`. */
export function BotaoCandidata({ tom = "sobreClaro" }: { tom?: "sobreClaro" | "sobreEscuro" }) {
  const { rotulo, href, externo } = chamadaCandidata;

  if (!externo) {
    return (
      <Botao to={href} tom={tom}>
        {rotulo}
      </Botao>
    );
  }

  return (
    <Botao href={href} target="_blank" rel="noopener noreferrer" tom={tom}>
      {rotulo}
      <span className="sr-only"> (abre em nova aba)</span>
    </Botao>
  );
}
