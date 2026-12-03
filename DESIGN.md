---
name: LÍDERNEGRA
description: Site institucional do Programa de Mentoria LÍDERNEGRA, uma rede de mentoria e liderança para mulheres negras.
colors:
  vinho-oficial: "#722a38"
  vinho-hover: "#5f2230"
  dourado-luz: "#e0bd6a"
  dourado: "#ca9c57"
  dourado-texto: "#7d5a2c"
  creme: "#fbf7f0"
  creme-suave: "#f7f1e6"
  tinta: "#211012"
  tinta-texto: "#3a2226"
  tinta-suave: "#6b4b50"
typography:
  display:
    fontFamily: "Libre Baskerville, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.25rem, 6vw, 4.5rem)"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Libre Baskerville, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.875rem, 4vw, 3rem)"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.15
  title:
    fontFamily: "Libre Baskerville, Iowan Old Style, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Poppins, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Poppins, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  sm: "2px"
  full: "9999px"
spacing:
  section: "96px"
  gutter: "24px"
components:
  botao-principal-escuro:
    backgroundColor: "{colors.dourado-luz}"
    textColor: "{colors.vinho-oficial}"
    rounded: "{rounded.full}"
    padding: "12px 32px"
    height: "48px"
  botao-principal-claro:
    backgroundColor: "{colors.vinho-oficial}"
    textColor: "{colors.creme}"
    rounded: "{rounded.full}"
    padding: "12px 32px"
    height: "48px"
  botao-principal-claro-hover:
    backgroundColor: "{colors.vinho-hover}"
---

# Design System: LÍDERNEGRA

## Overview

**Creative North Star: "O Aquilombamento"**

Uma das palavras que as participantes da 6ª edição escolheram para definir a experiência foi *aquilombamento*. O visual parte dela: o site acolhe e reúne, em vez de exibir. Fala como uma publicação séria, com a voz humana da fundadora em primeiro plano, e nunca como um folheto de programa. A identidade vem do material oficial do programa: vinho profundo, serifa itálica elegante e filete dourado.

A ausência de pessoas é o principal risco. O sistema é feito para receber rostos e vozes reais de mulheres da rede. Quando não há material real e autorizado, a página é mais curta e mais honesta, e nunca preenchida com imagens genéricas.

**Key Characteristics:**
- Vinho oficial como superfície dominante nos momentos de abertura e destaque; creme para leitura.
- Dourado como acento fino, nunca como fundo grande.
- Serifa itálica para títulos e frases-gancho; sans limpa para corpo e interface.
- Fotografia real de mulheres negras em contexto profissional, sem estereótipos.
- Nenhuma informação inventada: onde falta conteúdo real, a interface diz isso com honestidade.

## Colors

Vinho e creme sustentam a leitura; o dourado pontua. O vinho é a cor do logo do programa (#722A38).

### Primary
- **Vinho LÍDERNEGRA** (#722a38): a cor oficial da marca. Fundo do Hero, do bloco de Impacto, do rodapé e da linha do tempo; cor de títulos e do botão principal sobre fundo claro.
- **Vinho de interação** (#5f2230): hover do botão principal, numeração circular da jornada e barra de rolagem.

### Secondary
- **Dourado luz** (#e0bd6a): kickers, numerais grandes e o botão principal sobre fundo vinho.
- **Dourado** (#ca9c57, o ocre do Book da 6ª edição): filetes, marcadores, sublinhado dos links e anel de foco.
- **Dourado de texto** (#7d5a2c): o dourado usado como texto pequeno sobre creme, escurecido para atingir contraste AA.

### Neutral
- **Creme** (#fbf7f0): fundo padrão das páginas.
- **Creme suave** (#f7f1e6): faixas de respiro entre seções e o Impacto em Nossa história.
- **Tinta** (#211012), **Tinta de texto** (#3a2226) e **Tinta suave** (#6b4b50): texto corrido sobre creme, do mais forte ao mais discreto.

### Named Rules
**The Dourado Rare Rule.** O dourado pontua, não preenche. Ele aparece em filetes, marcadores, numerais e no botão principal sobre vinho. Nunca cobre uma superfície grande.

**The Vinho Único Rule.** Existe um único vinho de marca (#722A38). Não criar variações escuras para fundos: o marrom escuro anterior foi substituído por ele.

## Typography

**Display Font:** Libre Baskerville, pesos 400 normal, 400 itálico e 700 (com Iowan Old Style, Georgia). É a serifa do material oficial (Book da 6ª edição e apresentações).
**Body Font:** Poppins, pesos 400, 500 e 600 (com Helvetica Neue, Arial). É a sans do material oficial.

**Character:** uma serifa editorial em itálico, com autoridade e calor, sobre uma sans humanista legível. O par lembra uma publicação, não um site corporativo.

### Hierarchy
- **Display** (400 itálico, 36 a 72px, 1.1): título do Hero, um por página.
- **Headline** (400 itálico, 30 a 48px, 1.15): título de cada seção e frases-gancho, como "Uma mentoria termina. Uma rede permanece."
- **Title** (400, 20 a 24px): nomes de etapas, de pilares e de itens.
- **Body** (400, 16 a 18px, 1.65): texto corrido, com largura máxima de 65 a 75 caracteres.
- **Label** (600, 14px, tracking 0,08em, caixa alta): links de chamada em texto e kickers.

### Named Rules
**The Itálico Escasso Rule.** O itálico é a voz dos títulos e das frases-gancho, e só deles. Não usar itálico em parágrafos, e evitar dois títulos itálicos disputando a mesma seção.

## Layout

Um único contêiner de seção (`max-w-6xl`, 1152px) com margem lateral de 24px no celular e 40px a partir de md: todos os títulos começam na mesma margem esquerda. Textos corridos usam colunas de leitura estreitas (`max-w-3xl`) alinhadas à esquerda desse mesmo contêiner. Respiro vertical de seção: 64px no celular e 96px no desktop (`py-16 md:py-24`); faixas de apoio usam 48px.

O menu tem 4 âncoras e um botão; a partir de 1024px aparece completo, e abaixo disso vira um menu recolhível. Blocos longos usam divulgação progressiva: a linha do tempo da história abre por clique, e a Jornada da Home aparece resumida, com os módulos na página O programa. Alvos de toque têm pelo menos 44px de altura no celular.

## Elevation & Depth

Sem sombras. A profundidade vem de camadas tonais: vinho, creme e creme profundo alternam por seção, e filetes finos (dourado ou vinho a 15% de opacidade) separam grupos. Nenhum cartão flutuante.

### Named Rules
**The Plano Rule.** Superfícies são planas em repouso e em hover. O único estado é a mudança de cor ou a espessura do sublinhado.

## Shapes

Formas retas e editoriais. Fotografias com cantos quase retos (2px). O botão principal é a única forma arredondada por completo (pílula). O círculo preenchido é o motivo recorrente para numeração, e os arcos dourados concêntricos aparecem no canto do Hero e dos cabeçalhos de página.

## Components

### Buttons
- **Shape:** pílula (9999px), altura mínima de 48px.
- **Principal sobre vinho:** fundo dourado luz, texto vinho. Usado uma vez por bloco de chamada.
- **Principal sobre claro:** fundo vinho, texto creme; hover para o vinho de interação.
- **Secundário:** link de texto em caixa alta, sublinhado dourado de 2px com deslocamento de 8px, altura mínima de 44px.
- **Foco:** anel dourado de 2px, com deslocamento de 3 a 4px.

### Numeração circular
Círculo vinho de 56px com número em Libre Baskerville dourado. Serve para sequências reais, como as etapas da jornada.

### Linha do tempo expansível
Cada ano é um botão com `aria-expanded`: mostra o ano, um número em destaque e uma frase, e abre o texto completo e o espaço da foto da turma.

### Faixa de indicadores
Lista de definições sobre vinho, com número grande em dourado luz e rótulo curto em creme. Só recebe dados oficiais.

### Patrocinadores e apoiadores
Última seção da Home, em creme suave, logo antes do rodapé. Os logos são agrupados por categoria, sem cartões, cada grupo aberto por um filete dourado. O Patrocínio Master usa logos grandes e até 3 colunas, sempre em cores. O Apoio Institucional usa logos menores em até 5 colunas, em tons de cinza que ganham cor no hover. O hover acende um sublinhado dourado de 2px sob o logo. Fecha com um único link de texto para organizações interessadas (e-mail). Não aparece no site publicado enquanto não houver apoiadores oficiais; os exemplos de `src/data/apoiadores.ts` só existem em desenvolvimento.

### Navegação
Cabeçalho fixo sobre creme com o logo em vinho. Quatro âncoras da Home (Impacto, Como funciona, Apoiadores, Contato) e o botão "Área da Mentorada". As páginas internas ficam no rodapé.

## Do's and Don'ts

### Do:
- **Do** usar o vinho #722A38 como única cor escura de marca.
- **Do** manter um único botão preenchido por bloco de chamada, e o resto como link de texto.
- **Do** dizer o estado real das inscrições onde houver uma chamada para participar.
- **Do** usar fotografia real e autorizada de mulheres negras; sem material, encurtar a página.
- **Do** qualificar dados de impacto com a origem, como "primeira turma".

### Don't:
- **Don't** inventar números, depoimentos, mentoras ou apoiadores; deixar a estrutura pronta e vazia.
- **Don't** usar sombras, cartões aninhados ou gradientes em texto.
- **Don't** repetir o mesmo bloco de "título, parágrafo e link" em sequência; variar a escala.
- **Don't** usar o dourado como texto pequeno sobre creme além do tom já escurecido (#7d5a2c).
- **Don't** repetir listas de cinco itens em colunas em seções vizinhas.
