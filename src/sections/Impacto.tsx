import { fonteImpacto, indicadoresImpacto, palavrasSextaEdicao } from "../data/impacto";
import { Titulo } from "../components/Titulo";
import { TextLink } from "../components/TextLink";

type Tom = "escuro" | "claro";

const estilos = {
  escuro: {
    secao: "bg-wine-900 text-cream-50",
    tomMarca: "sobreEscuro",
    tomLink: "onDark",
    filete: "border-gold-500/40",
    numero: "text-gold-400",
    rotulo: "text-cream-100/85",
    nota: "text-cream-100/70",
    palavra: "text-gold-400",
  },
  claro: {
    secao: "bg-cream-100 text-ink-900",
    tomMarca: "sobreClaro",
    tomLink: "onLight",
    filete: "border-wine-900/20",
    numero: "text-wine-900",
    rotulo: "text-ink-700",
    nota: "text-ink-500",
    palavra: "text-gold-600",
  },
} as const;

interface ImpactoProps {
  comLink?: boolean;
  /** Fundo escuro ou claro (padrão). */
  tom?: Tom;
  /** Mostra as palavras que as participantes da 6ª edição escolheram, abaixo dos números. */
  palavras?: boolean;
}

export function Impacto({ comLink = false, tom = "claro", palavras = false }: ImpactoProps) {
  const e = estilos[tom];

  return (
    <section id="impacto" aria-labelledby="titulo-impacto" className={`scroll-mt-24 py-16 md:py-20 ${e.secao}`}>
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Titulo tom={e.tomMarca} tamanho="secundario" id="titulo-impacto">
          O que a rede já construiu
        </Titulo>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-10 lg:grid-cols-3">
          {indicadoresImpacto.map((item) => (
            <div key={item.label} className={`flex flex-col border-t pt-5 ${e.filete}`}>
              <dt className={`order-2 mt-3 max-w-[18rem] font-sans text-sm leading-snug md:text-base ${e.rotulo}`}>
                {item.label}
              </dt>
              <dd className={`order-1 font-display text-3xl italic md:text-5xl ${e.numero}`}>{item.valor}</dd>
            </div>
          ))}
        </dl>

        <p className={`mt-10 max-w-2xl font-sans text-sm ${e.nota}`}>{fonteImpacto}</p>

        {palavras && (
          <div className={`mt-16 border-t pt-10 ${e.filete}`}>
            <p className={`max-w-2xl font-sans text-base leading-relaxed md:text-lg ${e.rotulo}`}>
              No primeiro encontro da 6ª edição, em 2026, as próprias participantes escolheram palavras para falar
              do que estavam vivendo.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-1" aria-label="Palavras escolhidas pelas participantes">
              {palavrasSextaEdicao.map((palavra) => (
                <li key={palavra} className={`font-display text-xl italic ${e.palavra}`}>
                  {palavra}
                </li>
              ))}
            </ul>
          </div>
        )}

        {comLink && (
          <div className="mt-6">
            <TextLink to="/historia#impacto" tone={e.tomLink}>
              Ver a história completa
            </TextLink>
          </div>
        )}
      </div>
    </section>
  );
}
