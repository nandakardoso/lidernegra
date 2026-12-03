import vania from "../assets/vania-neves.jpg";
import { TextLink } from "../components/TextLink";
import { origemResumo, perguntaOrigem, proposito } from "../data/historiaLiderNegra";
import { Kicker } from "../components/Kicker";
import { Titulo } from "../components/Titulo";

export function Origem() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 md:py-24 md:px-10">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <Titulo>
            Tudo começou com uma pergunta.
          </Titulo>

          <div className="mt-8 max-w-2xl space-y-5 font-sans text-lg leading-relaxed text-ink-700">
            <p>{origemResumo}</p>
            <p className="border-l-2 border-gold-500 pl-6 font-display text-xl italic text-wine-900">
              {perguntaOrigem}
            </p>
            <p>Esse incômodo virou propósito e, em 2021, virou programa.</p>
          </div>

          <div className="mt-10 max-w-2xl border-t border-gold-500/60 pt-6">
            <Kicker>Nosso propósito</Kicker>
            <p className="mt-3 font-display text-xl leading-snug text-wine-900 md:text-2xl">{proposito}</p>
          </div>

          <div className="mt-10">
            <TextLink to="/historia">Ler a história completa</TextLink>
          </div>
        </div>

        <figure>
          <img
            src={vania}
            alt="Vânia Neves, fundadora do LÍDERNEGRA"
            width={600}
            height={670}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-sm object-cover object-top"
          />
          <figcaption className="mt-4 border-l-2 border-gold-500 pl-4">
            <p className="font-display text-xl text-wine-900">Vânia Neves</p>
            <p className="font-sans text-sm text-ink-700">Fundadora do LÍDERNEGRA</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
