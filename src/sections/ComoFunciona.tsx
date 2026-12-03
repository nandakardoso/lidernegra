import { frentesJornada, jornadaLiderNegra } from "../data/jornada";
import { NumberBadge } from "../components/NumberBadge";
import { TextLink } from "../components/TextLink";
import { Titulo } from "../components/Titulo";

/** Visão escaneável da metodologia na Home: duas frentes, cinco etapas e a comunidade. O detalhe fica em O programa. */
export function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="titulo-como-funciona" className="scroll-mt-24 bg-cream-100 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Titulo id="titulo-como-funciona">Como funciona</Titulo>
        <p className="mt-4 max-w-2xl font-sans text-lg leading-relaxed text-ink-700">
          Uma jornada gratuita em duas frentes complementares, organizada em cinco etapas, e uma rede que continua
          depois.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {frentesJornada.map((frente) => (
            <div key={frente.titulo} className="border-t-2 border-gold-500 pt-5">
              <h3 className="text-2xl text-wine-900">{frente.titulo}</h3>
              <p className="mt-3 max-w-md font-sans text-base leading-relaxed text-ink-700">{frente.descricao}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-xl text-wine-900">As cinco etapas da jornada</h3>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {jornadaLiderNegra.map((etapa) => (
            <li key={etapa.numero} className="flex gap-4 lg:flex-col">
              <NumberBadge numero={etapa.numero} />
              <div>
                <p className="text-lg leading-snug text-wine-900">
                  <span className="sr-only">Etapa {etapa.numero}: </span>
                  {etapa.titulo}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-700">{etapa.objetivo}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-6 border-t border-wine-900/15 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
          <p className="max-w-2xl font-sans text-base leading-relaxed text-ink-700">
            <span className="font-semibold text-wine-900">Rede de apoio permanente.</span> Depois da jornada, a
            Comunidade LÍDERNEGRA segue com networking, oportunidades, eventos e cursos de instituições apoiadoras.
          </p>
          <TextLink to="/programa" className="shrink-0">
            Ver o programa completo
          </TextLink>
        </div>
      </div>
    </section>
  );
}
