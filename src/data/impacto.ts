export interface Indicador {
  valor: string;
  label: string;
}

/**
 * Números oficiais do LÍDERNEGRA, conforme o Book da 6ª edição (2026). Só incluir aqui dados oficiais.
 * Os três percentuais vêm da pesquisa de julho de 2026 com alumni (1ª a 5ª edição): ver `fonteImpacto`.
 */
export const indicadoresImpacto: Indicador[] = [
  { valor: "216", label: "mulheres negras certificadas em seis edições, desde 2021" },
  { valor: "99%", label: "aumentaram a autoconfiança" },
  { valor: "86%", label: "mudaram de posição ou tiveram aumento salarial" },
  { valor: "56%", label: "foram promovidas" },
  { valor: "750+", label: "mulheres inscritas na 6ª edição, em 2026" },
  { valor: "cerca de 60", label: "voluntários, entre organização, palestrantes e mentoras" },
];

/** Origem dos percentuais, exibida junto aos números. */
export const fonteImpacto =
  "Percentuais da pesquisa de julho de 2026 com mentoradas alumni respondentes, da 1ª à 5ª edição.";

/** A turma da 6ª edição, conforme o Book LÍDERNEGRA 2026. */
export const turmaSextaEdicao = {
  profissionais: "39",
  areas: "14",
  exemplosAreas: ["Tech", "Finanças", "ESG", "Comercial", "Saúde", "Jurídico e Compliance", "Customer Experience"],
};

/** Palavras escolhidas pelas participantes no primeiro encontro da 6ª edição. */
export const palavrasSextaEdicao = ["Aquilombamento", "União", "Pertencimento", "Motivação", "Comunidade"];
