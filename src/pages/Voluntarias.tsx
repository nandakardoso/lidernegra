import { PageHero } from "../components/PageHero";
import { TextLink } from "../components/TextLink";
import { Titulo } from "../components/Titulo";
import { gruposVoluntarias, voluntarias, type Voluntaria } from "../data/voluntarias";
import { contato } from "../data/contato";

function iniciais(nome: string) {
  const partes = nome.trim().split(/\s+/);
  return (partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : "")).toUpperCase();
}

function CartaoVoluntaria({ pessoa }: { pessoa: Voluntaria }) {
  const funcao = [pessoa.cargo, pessoa.empresa].filter(Boolean).join(" · ");

  return (
    <li className="flex flex-col">
      {pessoa.foto ? (
        <img
          src={pessoa.foto}
          alt={`Retrato de ${pessoa.nome}`}
          loading="lazy"
          decoding="async"
          width={480}
          height={600}
          className="aspect-[4/5] w-full rounded-sm bg-cream-100 object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[4/5] w-full items-center justify-center rounded-sm bg-wine-900 font-display text-4xl italic text-gold-400"
        >
          {iniciais(pessoa.nome)}
        </div>
      )}
      <h3 className="mt-4 text-lg leading-snug text-wine-900">{pessoa.nome}</h3>
      {funcao && <p className="mt-1 font-sans text-sm leading-snug text-ink-500">{funcao}</p>}
      {pessoa.linkedin && (
        <a
          href={pessoa.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex min-h-11 items-center self-start font-sans text-sm font-semibold text-wine-800 underline decoration-gold-500 decoration-2 underline-offset-4 hover:decoration-4"
        >
          LinkedIn
          <span className="sr-only"> de {pessoa.nome} (abre em nova aba)</span>
        </a>
      )}
    </li>
  );
}

export function Voluntarias() {
  const grupos = gruposVoluntarias
    .map((grupo) => ({ grupo, pessoas: voluntarias.filter((v) => v.grupo === grupo) }))
    .filter((g) => g.pessoas.length > 0);

  return (
    <>
      <PageHero titulo="Quem faz o LÍDERNEGRA acontecer">
        Cerca de 60 voluntários, entre integrantes da organização, palestrantes e mentoras, dedicam tempo e
        experiência ao desenvolvimento de outras mulheres.
      </PageHero>

      {grupos.map(({ grupo, pessoas }, i) => (
        <section
          key={grupo}
          aria-labelledby={`grupo-${i}`}
          className={`py-16 md:py-20 ${i % 2 === 1 ? "bg-cream-100" : ""}`}
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <Titulo tamanho="secundario" id={`grupo-${i}`}>
              {grupo}
            </Titulo>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
              {pessoas.map((pessoa) => (
                <CartaoVoluntaria key={pessoa.id} pessoa={pessoa} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Titulo tamanho="secundario">Quer ser voluntária?</Titulo>
        <p className="mt-4 max-w-2xl font-sans text-lg leading-relaxed text-ink-700">
          Mentoras, palestrantes e profissionais que queiram apoiar a organização são bem-vindas. Fale com a equipe.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-2">
          <TextLink href={contato.whatsapp} target="_blank" rel="noopener noreferrer">
            Falar pelo WhatsApp
          </TextLink>
          <TextLink to="/programa">Conhecer o programa</TextLink>
        </div>
      </section>
    </>
  );
}
