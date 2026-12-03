import { apoiadores, categoriasApoio, type Apoiador, type CategoriaApoio } from "../data/apoiadores";
import { contato } from "../data/contato";
import { Kicker } from "../components/Kicker";
import { TextLink } from "../components/TextLink";
import { Titulo } from "../components/Titulo";
import { useCopiaEmail } from "../components/useCopiaEmail";

/** Escala de cada categoria: o Patrocínio Master tem logos maiores e menos colunas. */
const estilosCategoria: Record<CategoriaApoio, { grade: string; caixa: string; logo: string; nome: string; beneficio: string }> = {
  "Patrocínio Master": {
    grade: "grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3",
    caixa: "h-24 md:h-28",
    logo: "max-h-20 md:max-h-24",
    nome: "text-2xl md:text-3xl",
    beneficio: "text-base",
  },
  "Apoio Institucional": {
    grade: "grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5",
    caixa: "h-16",
    logo: "max-h-12",
    nome: "text-lg",
    beneficio: "text-sm",
  },
};

const assuntoMidiaKit = encodeURIComponent("Mídia kit LÍDERNEGRA");

function ItemApoiador({ apoiador }: { apoiador: Apoiador }) {
  const estilo = estilosCategoria[apoiador.categoria];

  // Tratamento neutro: logos em tons de cinza, que ganham cor no hover, para não competir com as chamadas principais.
  // mix-blend-multiply funde fundos brancos de logos em JPG/PNG ao creme da página.
  const marca = apoiador.logo ? (
    <img
      src={apoiador.logo}
      alt={`Logo de ${apoiador.nome}`}
      loading="lazy"
      decoding="async"
      className={`w-auto max-w-full object-contain opacity-70 mix-blend-multiply grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0 ${estilo.logo}`}
    />
  ) : (
    <span className={`text-balance font-display leading-tight text-ink-500 transition-colors duration-200 group-hover:text-wine-900 ${estilo.nome}`}>
      {apoiador.nome}
    </span>
  );

  const caixa = `group flex w-full items-center justify-center border-b-2 border-transparent px-2 text-center ${estilo.caixa}`;

  return (
    <li className="flex flex-col items-center text-center">
      {apoiador.site ? (
        <a
          href={apoiador.site}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${apoiador.nome}, site oficial (abre em nova aba)`}
          className={`${caixa} transition-colors duration-200 hover:border-gold-500 focus-visible:border-gold-500`}
        >
          {marca}
        </a>
      ) : (
        <div className={caixa}>{marca}</div>
      )}
      {apoiador.beneficioMentorada && (
        <p className={`mt-3 max-w-xs font-sans leading-snug text-ink-500 ${estilo.beneficio}`}>
          <span className="sr-only">Para as mentoradas: </span>
          {apoiador.beneficioMentorada}
        </p>
      )}
    </li>
  );
}

/** Patrocinadores e apoiadores, agrupados por categoria, com convite para novas organizações. */
export function SecaoApoiadores() {
  const { copiado, aoClicar } = useCopiaEmail();
  const grupos = categoriasApoio
    .map((categoria) => ({ categoria, itens: apoiadores.filter((a) => a.categoria === categoria) }))
    .filter((grupo) => grupo.itens.length > 0);

  return (
    <section id="apoiadores" aria-labelledby="titulo-apoiadores" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Kicker>Quem caminha com a gente</Kicker>
        <Titulo tamanho="secundario" id="titulo-apoiadores" className="mt-3">
          Patrocinadores e apoiadores
        </Titulo>
        {grupos.length > 0 && (
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink-700">
            O LÍDERNEGRA nasceu como uma iniciativa independente e conta com o apoio fundamental destas organizações.
          </p>
        )}

        {grupos.length > 0 && (
          <div className="mt-12 space-y-14">
            {grupos.map(({ categoria, itens }) => (
              <div key={categoria}>
                <h3 className="border-t border-gold-500/60 pt-4 text-lg text-wine-900">{categoria}</h3>
                <ul className={`mt-8 grid items-start ${estilosCategoria[categoria].grade}`}>
                  {itens.map((apoiador) => (
                    <ItemApoiador key={apoiador.id} apoiador={apoiador} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="mt-14 flex flex-col gap-2 border-t border-wine-900/15 pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p className="font-sans text-base text-ink-700">Sua empresa quer apoiar a próxima turma?</p>
          <TextLink href={`mailto:${contato.email}?subject=${assuntoMidiaKit}`} onClick={aoClicar} className="shrink-0">
            {copiado ? `E-mail copiado: ${contato.email}` : "Solicite o mídia kit"}
          </TextLink>
          <span role="status" className="sr-only">{copiado ? "Endereço de e-mail copiado." : ""}</span>
        </div>
      </div>
    </section>
  );
}
