import { BotaoCandidata } from "../components/BotaoCandidata";
import { IconeCanal, type Canal } from "../components/IconeCanal";
import { TextLink } from "../components/TextLink";
import { Titulo } from "../components/Titulo";
import { contato } from "../data/contato";
import { chamadaCandidata } from "../data/inscricoes";
import { useCopiaEmail } from "../components/useCopiaEmail";

const canais: { canal: Canal; nome: string; detalhe: string; href: string; externo: boolean }[] = [
  { canal: "instagram", nome: "Instagram", detalhe: "@lidernegraoficial", href: contato.instagram, externo: true },
  { canal: "whatsapp", nome: "WhatsApp", detalhe: "+55 21 97146-4241", href: contato.whatsapp, externo: true },
  { canal: "email", nome: "E-mail", detalhe: contato.email, href: `mailto:${contato.email}`, externo: false },
  { canal: "linkedin", nome: "LinkedIn", detalhe: "LÍDERNEGRA", href: contato.linkedin, externo: true },
];

/** Chamada final da Home: ação para candidatas e canais de contato. */
export function Convite() {
  const { copiado, aoClicar } = useCopiaEmail();

  return (
    <section id="contato" aria-labelledby="titulo-contato" className="scroll-mt-24 bg-cream-100 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Titulo tamanho="destaque" id="titulo-contato">
          Faça parte da rede.
        </Titulo>
        <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-ink-700">{chamadaCandidata.aviso}</p>

        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-2">
          <BotaoCandidata />
          <TextLink to="/participar">Ver quem pode participar</TextLink>
        </div>

        <ul className="mt-14 grid gap-x-8 border-t border-wine-900/15 sm:grid-cols-2 lg:grid-cols-4" aria-label="Canais de contato">
          {canais.map((c) => (
            <li key={c.canal} className="border-b border-wine-900/15 lg:border-b-0">
              <a
                href={c.href}
                {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={c.canal === "email" ? aoClicar : undefined}
                className="group flex min-h-11 items-center gap-4 py-5"
              >
                <IconeCanal canal={c.canal} className="h-5 w-5 shrink-0 text-wine-900" />
                <span className="min-w-0">
                  <span className="block font-sans text-sm font-semibold text-wine-900 underline decoration-gold-500 decoration-2 underline-offset-4 group-hover:decoration-4">
                    {c.canal === "email" && copiado ? "E-mail copiado" : c.nome}
                  </span>
                  <span className="block break-words font-sans text-sm text-ink-500">{c.detalhe}</span>
                </span>
                {c.externo && <span className="sr-only"> (abre em nova aba)</span>}
              </a>
            </li>
          ))}
        </ul>
        <span role="status" className="sr-only">{copiado ? "Endereço de e-mail copiado." : ""}</span>
      </div>
    </section>
  );
}
