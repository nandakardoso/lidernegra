export interface Depoimento {
  /** Identificador único, em minúsculas e sem espaços (ex.: "maria-silva"). */
  id: string;
  nome: string;
  /** Papel na rede, ex.: "Mentorada da 5ª edição" ou "Mentora voluntária". */
  papel: string;
  /** Cargo e empresa atuais, se a pessoa autorizar (ex.: "Gerente de Produto, Empresa X"). */
  cargo?: string;
  /** O depoimento, nas palavras da própria pessoa. Ideal: até 3 frases. */
  texto: string;
  /** Foto autorizada em `public/depoimentos/` (ex.: "/depoimentos/maria-silva.jpg"). */
  foto?: string;
}

/**
 * Depoimentos REAIS de mentoradas e mentoras, com autorização de uso de nome, texto e foto.
 * Enquanto a lista estiver vazia, a seção de prova social mostra apenas as palavras escolhidas
 * pelas participantes da 6ª edição (`palavrasSextaEdicao`, em `impacto.ts`).
 * Exemplo de item:
 *   { id: "nome-sobrenome", nome: "Nome Sobrenome", papel: "Mentorada da 5ª edição", texto: "..." }
 */
export const depoimentos: Depoimento[] = [];
