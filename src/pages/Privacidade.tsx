import { PageHero } from "../components/PageHero";
import { Titulo } from "../components/Titulo";
import { contato } from "../data/contato";

export function Privacidade() {
  return (
    <>
      <PageHero titulo="Política de Privacidade" />
      <section className="mx-auto max-w-6xl px-6 py-16 font-sans text-base leading-relaxed text-ink-700 md:px-10 md:py-24 [&>*]:max-w-3xl">
        <Titulo as="h2" tamanho="secundario">Dados pessoais</Titulo>
        <p className="mt-4">
          Este site não coleta dados pessoais por formulário. Os contatos acontecem por canais externos, como
          WhatsApp, Instagram, LinkedIn e e-mail, que seguem as políticas de cada plataforma.
        </p>

        <Titulo as="h2" tamanho="secundario" className="mt-12">
          Estatísticas de visitas
        </Titulo>
        <p className="mt-4">
          Para entender quantas pessoas visitam o site e quais páginas são mais vistas, usamos o Vercel Web
          Analytics, da Vercel, empresa que hospeda o site. Ele não usa cookies e não identifica quem visita:
          registra apenas dados agregados, como a página vista, o site de origem da visita, o país, o tipo de
          dispositivo, o sistema operacional e o navegador.
        </p>

        <Titulo as="h2" tamanho="secundario" className="mt-12">
          Serviços de terceiros
        </Titulo>
        <p className="mt-4">
          As fontes do site são carregadas do Google Fonts. Ao abrir uma página, o navegador se conecta aos
          servidores do Google para baixá-las, conforme a política de privacidade do Google.
        </p>

        <Titulo as="h2" tamanho="secundario" className="mt-12">
          Dúvidas
        </Titulo>
        <p className="mt-4">
          Escreva para{" "}
          <a href={`mailto:${contato.email}`} className="text-wine-800 underline decoration-gold-500 decoration-2 underline-offset-4">
            {contato.email}
          </a>
          . A política de privacidade completa do programa está em elaboração.
        </p>
      </section>
    </>
  );
}
