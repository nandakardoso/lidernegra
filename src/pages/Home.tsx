import { Hero } from "../sections/Hero";
import { Impacto } from "../sections/Impacto";
import { Origem } from "../sections/Origem";
import { ComoFunciona } from "../sections/ComoFunciona";
import { HistoriasLiderancas } from "../sections/HistoriasLiderancas";
import { SecaoApoiadores } from "../sections/SecaoApoiadores";
import { Convite } from "../sections/Convite";

/**
 * Ordem de leitura: proposta de valor → autoridade (números) → sobre e propósito → como funciona →
 * prova social → apoiadores → chamada final e contato.
 */
export function Home() {
  return (
    <>
      <Hero />
      <Impacto />
      <Origem />
      <ComoFunciona />
      <HistoriasLiderancas />
      <SecaoApoiadores />
      <Convite />
    </>
  );
}
