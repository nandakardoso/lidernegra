export type GrupoVoluntaria = "Organização" | "Mentoras" | "Palestrantes";

export interface Voluntaria {
  /** Identificador único, em minúsculas e sem espaços (ex.: "maria-silva"). */
  id: string;
  nome: string;
  grupo: GrupoVoluntaria;
  /** Cargo atual (ex.: "Diretora de RH"). */
  cargo?: string;
  empresa?: string;
  /** Foto autorizada em `public/voluntarias/` (ex.: "/voluntarias/maria-silva.jpg"). Sem foto, aparecem as iniciais. */
  foto?: string;
  /** Perfil do LinkedIn (https://www.linkedin.com/in/...). */
  linkedin?: string;
}

/** Ordem de exibição dos grupos na página Voluntárias. */
export const gruposVoluntarias: GrupoVoluntaria[] = ["Organização", "Mentoras", "Palestrantes"];

/**
 * Voluntárias e voluntários REAIS do LÍDERNEGRA, com autorização de uso de nome e foto.
 * PENDENTE: preencher com os nomes da apresentação da formatura de 2026.
 * Enquanto a lista estiver vazia, a página mostra só o texto institucional, sem grade de fotos.
 * Exemplo de item:
 *   { id: "maria-silva", nome: "Maria Silva", grupo: "Mentoras", cargo: "Diretora de RH", empresa: "Empresa X",
 *     foto: "/voluntarias/maria-silva.jpg", linkedin: "https://www.linkedin.com/in/maria-silva" }
 */
export const voluntarias: Voluntaria[] = [];
