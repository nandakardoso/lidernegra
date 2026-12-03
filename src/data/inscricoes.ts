import { contato } from "./contato";

/**
 * Status das inscrições. É a ÚNICA linha a trocar quando a situação mudar:
 * - "abertas": botão "Quero ser mentorada", leva ao formulário (`linkInscricao`).
 * - "lista-de-espera": botão "Entrar na lista de espera", leva a `linkListaEspera`.
 * - "fechadas": botão "Seguir no Instagram", para acompanhar a abertura da próxima edição.
 * Lembre também de atualizar a pergunta "As inscrições estão abertas?" em `faq.ts`.
 */
export type StatusInscricoes = "abertas" | "lista-de-espera" | "fechadas";

export const statusInscricoes: StatusInscricoes = "fechadas";

/** Formulário de inscrição da edição (plataforma da Cia de Talentos). Preencher quando as inscrições abrirem. */
const linkInscricao = "";
/** Formulário da lista de espera, se houver. */
const linkListaEspera = "";

export interface ChamadaCandidata {
  rotulo: string;
  href: string;
  /** Abre em nova aba (link externo). */
  externo: boolean;
  /** Frase curta que acompanha o botão e diz o estado real das inscrições. */
  aviso: string;
}

const chamadas: Record<StatusInscricoes, ChamadaCandidata> = {
  abertas: {
    rotulo: "Quero ser mentorada",
    href: linkInscricao || "/participar",
    externo: Boolean(linkInscricao),
    aviso: "Inscrições abertas para a próxima turma.",
  },
  "lista-de-espera": {
    rotulo: "Entrar na lista de espera",
    href: linkListaEspera || contato.instagram,
    externo: true,
    aviso: "Inscrições encerradas. Entre na lista de espera para ser avisada quando a próxima edição abrir.",
  },
  fechadas: {
    rotulo: "Seguir no Instagram",
    href: contato.instagram,
    externo: true,
    aviso: "Inscrições fechadas no momento. Siga o LÍDERNEGRA no Instagram para saber quando a próxima edição abre.",
  },
};

export const chamadaCandidata: ChamadaCandidata = chamadas[statusInscricoes];
