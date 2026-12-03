import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

/**
 * Renderiza uma rota em HTML no build (scripts/gerar-paginas.mjs). Assim o conteúdo já vem no HTML,
 * legível por buscadores, prévias de link e ferramentas que não executam JavaScript; no navegador,
 * o React só "hidrata" esse HTML (main.tsx).
 */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
