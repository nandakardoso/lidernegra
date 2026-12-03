export type CategoriaApoio = "Patrocínio Master" | "Apoio Institucional";

export interface Apoiador {
  /** Identificador único, em minúsculas e sem espaços (ex.: "cia-de-talentos"). */
  id: string;
  nome: string;
  categoria: CategoriaApoio;
  /** Logo oficial em `public/apoiadores/` (ex.: "/apoiadores/cia-de-talentos.svg"). Sem logo, o nome aparece em texto. */
  logo?: string;
  /** Site oficial (https://...). Sem site, o item não vira link. */
  site?: string;
  /** Benefício oferecido às mentoradas, se houver (ex.: "Curso on-line de tecnologia e inovação"). */
  beneficioMentorada?: string;
}

/** Ordem de exibição das categorias: o Patrocínio Master vem primeiro, com mais destaque. */
export const categoriasApoio: CategoriaApoio[] = ["Patrocínio Master", "Apoio Institucional"];

/**
 * Apoiadores OFICIAIS, conforme o Book LÍDERNEGRA 2026 (6ª edição). Só entram aqui organizações reais.
 * PENDENTE: confirmar a categoria de cada uma, o site oficial e o arquivo de logo autorizado.
 * Uma categoria sem itens não aparece; a seção em si aparece sempre, com o convite para novas apoiadoras.
 */
export const apoiadores: Apoiador[] = [
  {
    id: "singularity-university-brasil",
    nome: "Singularity University Brasil",
    categoria: "Apoio Institucional",
    beneficioMentorada: "Curso on-line sobre tecnologia e inovação",
  },
  {
    id: "cia-de-talentos",
    nome: "Cia de Talentos",
    categoria: "Apoio Institucional",
    beneficioMentorada: "Apoio nas etapas de inscrição e triagem",
  },
  { id: "weleda", nome: "Weleda", categoria: "Apoio Institucional" },
  { id: "b2b-match", nome: "B2B Match", categoria: "Apoio Institucional" },
  { id: "instituto-conselheira101", nome: "Instituto Conselheira101", categoria: "Apoio Institucional" },
];
