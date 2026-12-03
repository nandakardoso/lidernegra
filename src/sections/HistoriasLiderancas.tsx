import { depoimentos } from "../data/depoimentos";
import { palavrasSextaEdicao, turmaSextaEdicao } from "../data/impacto";
import { Kicker } from "../components/Kicker";
import { Titulo } from "../components/Titulo";
import { TextLink } from "../components/TextLink";

/**
 * Prova social. Mostra sempre dados reais da 6ª edição e as palavras escolhidas pelas participantes;
 * os depoimentos aparecem quando `src/data/depoimentos.ts` tiver itens.
 */
export function HistoriasLiderancas() {
  return (
    <section id="historias" aria-labelledby="titulo-historias" className="scroll-mt-24 bg-wine-900 py-16 text-cream-50 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Kicker tom="sobreEscuro">Histórias de lideranças</Kicker>
        <Titulo tom="sobreEscuro" id="titulo-historias" className="mt-3">
          Quem vive a rede
        </Titulo>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="border-t border-gold-500/40 pt-6">
            <p className="font-sans text-base leading-relaxed text-cream-100/85 md:text-lg">
              A 6ª edição, em 2026, reuniu{" "}
              <strong className="font-display text-2xl font-normal italic text-gold-400">
                {turmaSextaEdicao.profissionais} profissionais
              </strong>{" "}
              de{" "}
              <strong className="font-display text-2xl font-normal italic text-gold-400">
                {turmaSextaEdicao.areas} áreas
              </strong>{" "}
              de atuação, como {turmaSextaEdicao.exemplosAreas.slice(0, -1).join(", ")} e{" "}
              {turmaSextaEdicao.exemplosAreas.at(-1)}.
            </p>
          </div>

          <div className="border-t border-gold-500/40 pt-6">
            <p className="font-sans text-base leading-relaxed text-cream-100/85 md:text-lg">
              No primeiro encontro, as próprias participantes escolheram palavras para definir o que estavam vivendo:
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2" aria-label="Palavras escolhidas pelas participantes da 6ª edição">
              {palavrasSextaEdicao.map((palavra) => (
                <li key={palavra} className="font-display text-2xl italic text-gold-400 md:text-3xl">
                  {palavra}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {depoimentos.length > 0 && (
          <ul className="mt-16 grid gap-12 md:grid-cols-2">
            {depoimentos.map((d) => (
              <li key={d.id}>
                <figure className="flex h-full flex-col border-l-2 border-gold-500 pl-6">
                  <blockquote className="font-sans text-lg leading-relaxed text-cream-50">
                    <p>“{d.texto}”</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    {d.foto && (
                      <img
                        src={d.foto}
                        alt={`Retrato de ${d.nome}`}
                        width={56}
                        height={56}
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-full object-cover"
                      />
                    )}
                    <span>
                      <span className="block font-display text-lg text-gold-400">{d.nome}</span>
                      <span className="block font-sans text-sm text-cream-100/80">
                        {d.papel}
                        {d.cargo && ` · ${d.cargo}`}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12">
          <TextLink to="/voluntarias" tone="onDark">
            Conhecer as voluntárias
          </TextLink>
        </div>
      </div>
    </section>
  );
}
