// Pré-renderização: depois do build, gera um HTML por rota com o conteúdo da página já renderizado
// (via dist-ssr/entry-server.js) e com título, descrição, canonical e Open Graph corretos. Robôs de
// busca, prévias de compartilhamento (WhatsApp, LinkedIn) e ferramentas que não executam JavaScript
// leem tudo direto do HTML; no navegador, o React hidrata esse conteúdo.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);

const dist = "dist";
const seo = JSON.parse(readFileSync("src/data/seo.json", "utf8"));
const base = readFileSync(join(dist, "index.html"), "utf8");

// Vercel Web Analytics: contagem de visitas sem cookies, só no site publicado (não em npm run dev).
// Só coleta depois de ativado no painel do Vercel (projeto lidernegra → Analytics → Enable).
const analytics =
  '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>' +
  '<script defer src="/_vercel/insights/script.js"></script>';

const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function pagina({ rota, titulo, descricao, url, indexar = true }) {
  let h = base;
  const raiz = '<div id="root"></div>';
  if (!h.includes(raiz)) throw new Error("index.html sem <div id=\"root\"></div>");
  // O React 19 põe no início do HTML as dicas de pré-carregamento (<link rel="preload">); elas vão para o <head>.
  const corpo = render(rota);
  const dicas = corpo.match(/^(?:<link [^>]*\/>)*/)[0];
  h = h.replace(raiz, () => `<div id="root">${corpo.slice(dicas.length)}</div>`);
  h = h.replace("</head>", () => `${dicas}${analytics}</head>`);
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(titulo)}</title>`);
  const meta = (re, novo) => { h = h.replace(re, novo); };
  meta(/(<meta name="description"\s+content=")[^"]*(")/, `$1${esc(descricao)}$2`);
  meta(/(<meta property="og:title"\s+content=")[^"]*(")/, `$1${esc(titulo)}$2`);
  meta(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(descricao)}$2`);
  meta(/(<meta name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(titulo)}$2`);
  meta(/(<meta name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(descricao)}$2`);
  meta(/(<meta property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`);
  meta(/(<link rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`);
  meta(/(<meta name="robots"\s+content=")[^"]*(")/, `$1${indexar ? "index, follow" : "noindex, follow"}$2`);
  return h;
}

function gravar(arquivo, conteudo) {
  const destino = join(dist, arquivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, conteudo);
}

let total = 0;
for (const [rota, meta] of Object.entries(seo.rotas)) {
  const url = seo.site + rota;
  const html = pagina({ ...meta, rota, url });
  gravar(rota === "/" ? "index.html" : join(rota.slice(1), "index.html"), html);
  total++;
}
// Página 404 real: o servidor devolve status 404 e o app mostra "Página não encontrada".
gravar("404.html", pagina({ ...seo.naoEncontrada, rota: "/pagina-nao-encontrada", url: seo.site + "/", indexar: false }));
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`gerar-paginas: ${total} rotas + 404.html`);
